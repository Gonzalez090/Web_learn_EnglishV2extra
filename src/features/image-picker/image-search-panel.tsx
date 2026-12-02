"use client";

import { ExternalLinkIcon, SearchIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

import { PIXABAY_PER_PAGE, type PixabaySearchResult } from "./pixabay.schema";

/**
 * แผงค้นภาพจาก Pixabay ของ 1 คำ/เรื่อง (หน้า /dev/image-picker) — เรียก /api/dev/pixabay (key อยู่ฝั่ง server)
 * ค้นอัตโนมัติด้วยคำค้นเริ่มต้นเมื่อเปิด · แก้คำค้น/ชนิดภาพได้ · ปุ่มเลือกภาพมาในขั้น 4.3
 */

type ImageType = "photo" | "illustration";
type ActiveSearch = { q: string; imageType: ImageType; page: number };
type SearchError =
  | { code: "too_many_requests"; retryAfter: number }
  | { code: "bad_request" | "server_error" | "bad_gateway" | "network" };
type SearchState =
  | { status: "loading" }
  | { status: "success"; result: PixabaySearchResult & { cached: boolean } }
  | { status: "error"; error: SearchError };

/** Pixabay ให้ดูผลได้ไม่เกินหน้า 20 (ตรงกับ pixabaySearchQuerySchema) */
const MAX_PAGE = 20;

function errorFromStatus(status: number, retryAfter: string | null): SearchError {
  if (status === 429) return { code: "too_many_requests", retryAfter: Number(retryAfter) || 60 };
  if (status === 400) return { code: "bad_request" };
  if (status === 502) return { code: "bad_gateway" };
  return { code: "server_error" };
}

export function ImageSearchPanel({ label, hint, defaultQuery }: { label: string; hint: string; defaultQuery: string }) {
  const t = useTranslations("devImagePicker");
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
            {state.result.images.map((image) => (
              <li key={image.pixabayId} className="flex flex-col overflow-hidden rounded-xl border bg-background">
                {/* dev-only: แสดงภาพจาก Pixabay ตรงๆ (CSP อนุญาตเฉพาะ dev) — เว็บจริงใช้ไฟล์ที่ดาวน์โหลดแล้วเท่านั้น */}
                <Image
                  src={image.webformatUrl}
                  alt={image.tags.join(", ")}
                  width={image.webformatWidth}
                  height={image.webformatHeight}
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
