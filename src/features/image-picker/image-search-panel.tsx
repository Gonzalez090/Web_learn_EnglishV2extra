"use client";

import { CheckIcon, DownloadIcon, ExternalLinkIcon, LinkIcon, MarsIcon, SearchIcon, SparklesIcon, VenusIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";

import { PIXABAY_PER_PAGE, type PixabayImage, type PixabaySearchResult } from "./pixabay.schema";
import {
  IMAGE_ACTION_ERRORS,
  type ImageActionErrorCode,
  SAVE_IMAGE_ERRORS,
  type SaveImageErrorCode,
  type SaveImageResponse,
  type SaveImageTarget,
} from "./save-image.schema";

/**
 * แผงค้นภาพจาก Pixabay ของ 1 คำ/เรื่อง (หน้า /dev/image-picker) — เรียก /api/dev/pixabay (key อยู่ฝั่ง server)
 * ค้นอัตโนมัติด้วยคำค้นเริ่มต้นเมื่อเปิด · แก้คำค้น/ชนิดภาพได้ · กด "เลือกภาพนี้" → POST /api/dev/images บันทึกภาพ + เครดิต
 */

type ImageType = "photo" | "illustration";
type Voice = "male" | "female";
type ActionBody = { action: "reuse"; imageId: string } | { action: "needs-ai"; needsAi: boolean } | { action: "voice"; voice: Voice };
type ActiveSearch = { q: string; imageType: ImageType; page: number };
type SearchError =
  | { code: "too_many_requests"; retryAfter: number }
  | { code: "bad_request" | "server_error" | "bad_gateway" | "network" };
type SearchState =
  | { status: "loading" }
  | { status: "success"; result: PixabaySearchResult & { cached: boolean } }
  | { status: "error"; error: SearchError };

type SaveState =
  | { status: "idle" }
  | { status: "saving"; pixabayId: number }
  | { status: "saved"; pixabayId: number; result: SaveImageResponse }
  | { status: "error"; pixabayId: number; code: SaveImageErrorCode | SearchError["code"]; retryAfter?: number };

type ActionState =
  | { status: "idle" }
  | { status: "working" }
  | { status: "done"; message: "reused" | "markedAi" | "unmarkedAi" | "voiceSet" | "voiceUnchanged"; imageId?: string; voice?: Voice }
  | { status: "error"; code: ImageActionErrorCode | "bad_request" | "server_error" | "network" };

/** spec: ภาพ ≤ 60KB — เกินนี้ยังบันทึก แต่เตือนให้พิจารณาเลือกภาพที่เรียบกว่า */
const TARGET_KB = 60;

/** Pixabay ให้ดูผลได้ไม่เกินหน้า 20 (ตรงกับ pixabaySearchQuerySchema) */
const MAX_PAGE = 20;
/** ภาพแถวแรกโหลดทันที (LCP) ที่เหลือโหลดเมื่อเลื่อนถึง */
const EAGER_IMAGES = 3;

/** alt สั้นๆ: tags 3 คำแรกที่ไม่ซ้ำ (tags ของ Pixabay ยาวและซ้ำ) */
function shortAlt(image: PixabayImage): string {
  return [...new Set(image.tags.map((tag) => tag.toLowerCase()))].slice(0, 3).join(", ");
}

function errorFromStatus(status: number, retryAfter: string | null): SearchError {
  if (status === 429) return { code: "too_many_requests", retryAfter: Number(retryAfter) || 60 };
  if (status === 400) return { code: "bad_request" };
  if (status === 502) return { code: "bad_gateway" };
  return { code: "server_error" };
}

export function ImageSearchPanel({
  label,
  hint,
  defaultQuery,
  itemId,
  target,
  needsAi,
  currentImageId,
  voice,
  existingImages,
}: {
  label: string;
  hint: string;
  defaultQuery: string;
  itemId: string;
  target: SaveImageTarget;
  needsAi: boolean;
  currentImageId?: string;
  /** เสียงของคำตอนนี้ (เฉพาะคำศัพท์) — ตั้งตามเพศคนในภาพ */
  voice?: Voice;
  /** ภาพที่มีใน manifest แล้ว — ให้คำนี้ใช้ร่วมได้ (เฉพาะคำศัพท์) */
  existingImages: { id: string; path: string }[];
}) {
  const t = useTranslations("devImagePicker");
  const router = useRouter();
  const [save, setSave] = useState<SaveState>({ status: "idle" });
  const [action, setAction] = useState<ActionState>({ status: "idle" });
  const reusable = existingImages.filter((image) => image.id !== currentImageId);
  const [reuseChoice, setReuseChoice] = useState("");
  // หลัง refresh รายการอาจเปลี่ยน (เช่น ภาพที่เลือกกลายเป็นภาพปัจจุบัน) → ใช้ตัวแรกแทน
  const reuseId = reusable.some((image) => image.id === reuseChoice) ? reuseChoice : (reusable[0]?.id ?? "");
  const [query, setQuery] = useState(defaultQuery);
  const [imageType, setImageType] = useState<ImageType>("photo");
  /** คำค้นที่ค้นไปล่าสุด — ปุ่มเปลี่ยนหน้าใช้ค่านี้ ไม่ใช่ข้อความที่พิมพ์ค้างในช่อง */
  const [active, setActive] = useState<ActiveSearch>({ q: defaultQuery, imageType: "photo", page: 1 });
  const [state, setState] = useState<SearchState>({ status: "loading" });
  const abortRef = useRef<AbortController | null>(null);

  const search = useCallback(async (next: ActiveSearch) => {
    abortRef.current?.abort(); // ผลของคำค้นเก่าที่มาช้า ต้องไม่ทับผลใหม่
    const controller = new AbortController();
    abortRef.current = controller;
    setActive(next);
    setState({ status: "loading" });
    try {
      const params = new URLSearchParams({ q: next.q, imageType: next.imageType, page: String(next.page) });
      const response = await fetch(`/api/dev/pixabay?${params}`, { signal: controller.signal });
      if (!response.ok) {
        setState({ status: "error", error: errorFromStatus(response.status, response.headers.get("retry-after")) });
        return;
      }
      setState({ status: "success", result: await response.json() });
    } catch (error) {
      if (controller.signal.aborted) return;
      setState({ status: "error", error: { code: "network" } });
      console.error("[image-picker] search failed", error instanceof Error ? error.name : "unknown");
    }
  }, []);

  useEffect(() => {
    // ค้นครั้งแรกด้วยคำค้นเริ่มต้น — ค้นซ้ำจะได้ผลจาก cache 24 ชม. ฝั่ง server
    // eslint-disable-next-line react-hooks/set-state-in-effect -- เริ่มโหลดข้อมูลภายนอกตอนเปิดแผง
    void search({ q: defaultQuery, imageType: "photo", page: 1 });
    return () => abortRef.current?.abort();
  }, [defaultQuery, search]);

  async function selectImage(image: PixabayImage) {
    setSave({ status: "saving", pixabayId: image.pixabayId });
    try {
      const response = await fetch("/api/dev/images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, itemId, pixabayId: image.pixabayId, search: active }),
      });
      if (response.ok) {
        setSave({ status: "saved", pixabayId: image.pixabayId, result: await response.json() });
        router.refresh(); // อัปเดตสถานะ "มีภาพแล้ว" ในรายการคำ
        return;
      }
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      const code = SAVE_IMAGE_ERRORS.find((known) => known === body.error);
      const fallback = errorFromStatus(response.status, response.headers.get("retry-after"));
      setSave({
        status: "error",
        pixabayId: image.pixabayId,
        code: code ?? fallback.code,
        retryAfter: fallback.code === "too_many_requests" ? fallback.retryAfter : undefined,
      });
    } catch (error) {
      setSave({ status: "error", pixabayId: image.pixabayId, code: "network" });
      console.error("[image-picker] save failed", error instanceof Error ? error.name : "unknown");
    }
  }

  function doneMessage(body: ActionBody, changed: boolean): Extract<ActionState, { status: "done" }> {
    if (body.action === "reuse") return { status: "done", message: "reused", imageId: body.imageId };
    if (body.action === "needs-ai") return { status: "done", message: body.needsAi ? "markedAi" : "unmarkedAi" };
    return { status: "done", message: changed ? "voiceSet" : "voiceUnchanged", voice: body.voice };
  }

  async function runAction(body: ActionBody) {
    setAction({ status: "working" });
    try {
      const response = await fetch("/api/dev/images/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, target, itemId }),
      });
      if (response.ok) {
        const data = (await response.json().catch(() => ({}))) as { changed?: boolean };
        setAction(doneMessage(body, data.changed !== false));
        router.refresh(); // อัปเดตสถานะในรายการคำ + ปุ่มนี้
        return;
      }
      const error = ((await response.json().catch(() => ({}))) as { error?: string }).error;
      const code = IMAGE_ACTION_ERRORS.find((known) => known === error);
      setAction({ status: "error", code: code ?? (response.status === 400 ? "bad_request" : "server_error") });
    } catch (error) {
      setAction({ status: "error", code: "network" });
      console.error("[image-picker] action failed", error instanceof Error ? error.name : "unknown");
    }
  }

  const trimmed = query.trim();
  const canSearch = trimmed.length > 0 && trimmed.length <= 100 && state.status !== "loading";
  const totalPages =
    state.status === "success" ? Math.min(Math.ceil(state.result.totalHits / PIXABAY_PER_PAGE), MAX_PAGE) : 0;

  return (
    <section className="flex flex-col gap-4 rounded-2xl border bg-card p-4 text-card-foreground" aria-labelledby="image-search-title">
      <div>
        <h2 id="image-search-title" className="font-heading text-xl font-bold">
          {label}
        </h2>
        <p className="text-sm text-muted-foreground">{hint}</p>
      </div>

      <div className="flex flex-wrap items-end gap-2 rounded-xl border border-dashed p-3">
        {target.kind === "vocab" && reusable.length > 0 && (
          <form
            className="flex flex-wrap items-end gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              if (reuseId) void runAction({ action: "reuse", imageId: reuseId });
            }}
          >
            <label className="flex flex-col gap-1 text-sm">
              {t("reuseLabel")}
              <select className="h-10 rounded-lg border bg-background px-3" value={reuseId} onChange={(event) => setReuseChoice(event.target.value)}>
                {reusable.map((image) => (
                  <option key={image.id} value={image.id}>
                    {image.id} ({image.path})
                  </option>
                ))}
              </select>
            </label>
            <Button type="submit" variant="outline" disabled={action.status === "working"}>
              <LinkIcon aria-hidden />
              {t("reuseButton")}
            </Button>
          </form>
        )}
        <Button
          variant="outline"
          aria-pressed={needsAi}
          disabled={action.status === "working"}
          onClick={() => void runAction({ action: "needs-ai", needsAi: !needsAi })}
        >
          <SparklesIcon aria-hidden />
          {needsAi ? t("unmarkAi") : t("markAi")}
        </Button>
        {target.kind === "vocab" && currentImageId && voice && (
          <div role="group" aria-labelledby="voice-group-label" className="flex w-full flex-wrap items-center gap-2">
            <span id="voice-group-label" className="text-sm">
              {t("voiceLabel")}
            </span>
            {(["male", "female"] as const).map((option) => (
              <Button
                key={option}
                variant={voice === option ? "default" : "outline"}
                aria-pressed={voice === option}
                disabled={action.status === "working"}
                onClick={() => void runAction({ action: "voice", voice: option })}
              >
                {option === "male" ? <MarsIcon aria-hidden /> : <VenusIcon aria-hidden />}
                {t(option === "male" ? "voiceMale" : "voiceFemale")}
              </Button>
            ))}
            <p className="w-full text-xs text-muted-foreground">{t("voiceHint")}</p>
          </div>
        )}
        {action.status === "done" && (
          <p role="status" className="text-sm text-primary">
            {t(action.message, {
              imageId: action.imageId ?? "",
              voice: action.voice ? t(action.voice === "male" ? "voiceMale" : "voiceFemale") : "",
            })}
          </p>
        )}
        {action.status === "error" && (
          <p role="alert" className="text-sm text-destructive">
            {t(`actionErrors.${action.code}`)}
          </p>
        )}
      </div>

      <form
        className="flex flex-wrap items-end gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (canSearch) void search({ q: trimmed, imageType, page: 1 });
        }}
      >
        <label className="flex min-w-48 flex-1 flex-col gap-1 text-sm">
          {t("queryLabel")}
          <input
            className="h-10 rounded-lg border bg-background px-3"
            value={query}
            maxLength={100}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          {t("imageTypeLabel")}
          <select
            className="h-10 rounded-lg border bg-background px-3"
            value={imageType}
            onChange={(event) => setImageType(event.target.value as ImageType)}
          >
            <option value="photo">{t("photo")}</option>
            <option value="illustration">{t("illustration")}</option>
          </select>
        </label>
        <Button type="submit" disabled={!canSearch}>
          <SearchIcon aria-hidden />
          {t("search")}
        </Button>
      </form>

      <div aria-live="polite">
        {state.status === "loading" && <p className="text-sm text-muted-foreground">{t("searching")}</p>}
        {state.status === "error" && (
          <p role="alert" className="text-sm text-destructive">
            {state.error.code === "too_many_requests"
              ? t("errors.too_many_requests", { seconds: state.error.retryAfter })
              : t(`errors.${state.error.code}`)}
          </p>
        )}
        {state.status === "success" && (
          <p className="text-sm text-muted-foreground">
            {state.result.images.length === 0
              ? t("noResults", { query: active.q })
              : t("resultSummary", { query: active.q, page: active.page, totalPages, totalHits: state.result.totalHits })}
            {state.result.cached && ` · ${t("fromCache")}`}
          </p>
        )}
      </div>

      {state.status === "success" && state.result.images.length > 0 && (
        <>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {state.result.images.map((image, index) => (
              <li key={image.pixabayId} className="flex flex-col overflow-hidden rounded-xl border bg-background">
                {/* dev-only: แสดงภาพจาก Pixabay ตรงๆ (CSP อนุญาตเฉพาะ dev) — เว็บจริงใช้ไฟล์ที่ดาวน์โหลดแล้วเท่านั้น */}
                <Image
                  src={image.webformatUrl}
                  alt={shortAlt(image)}
                  width={image.webformatWidth}
                  height={image.webformatHeight}
                  loading={index < EAGER_IMAGES ? "eager" : "lazy"}
                  unoptimized
                  className="aspect-square w-full bg-muted object-contain"
                />
                <div className="flex flex-col gap-1 p-2 text-xs">
                  <span className="line-clamp-1 text-muted-foreground">{image.tags.join(", ")}</span>
                  <span>{t("byAuthor", { author: image.author, width: image.width, height: image.height })}</span>
                  <a
                    href={image.pageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline"
                  >
                    {t("openOnPixabay")}
                    <ExternalLinkIcon className="size-3" aria-hidden />
                  </a>
                  <Button
                    size="sm"
                    className="mt-1"
                    disabled={save.status === "saving"}
                    onClick={() => void selectImage(image)}
                  >
                    {save.status === "saved" && save.pixabayId === image.pixabayId ? <CheckIcon aria-hidden /> : <DownloadIcon aria-hidden />}
                    {save.status === "saving" && save.pixabayId === image.pixabayId ? t("saving") : t("selectImage")}
                  </Button>
                  {save.status !== "idle" && save.status !== "saving" && save.pixabayId === image.pixabayId && (
                    <p role={save.status === "error" ? "alert" : "status"} className={save.status === "error" ? "text-destructive" : "text-primary"}>
                      {save.status === "saved"
                        ? t(save.result.replaced ? "savedReplaced" : "saved", {
                            path: save.result.path,
                            width: save.result.width,
                            height: save.result.height,
                            kb: Math.round(save.result.bytes / 1024),
                          }) + (save.result.bytes > TARGET_KB * 1024 ? ` · ${t("overTarget", { target: TARGET_KB })}` : "")
                        : save.code === "too_many_requests"
                          ? t("errors.too_many_requests", { seconds: save.retryAfter ?? 60 })
                          : t(`saveErrors.${save.code}`)}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="flex gap-2">
            <Button variant="outline" disabled={active.page <= 1} onClick={() => void search({ ...active, page: active.page - 1 })}>
              {t("prevPage")}
            </Button>
            <Button
              variant="outline"
              disabled={active.page >= totalPages}
              onClick={() => void search({ ...active, page: active.page + 1 })}
            >
              {t("nextPage")}
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
