import { CheckIcon, ImageOffIcon, SparklesIcon } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import {
  loadLessonItems,
  loadPickerIndex,
  loadStageItems,
  loadPlaceItems,
  loadVocabImages,
  type PickerItem,
} from "@/features/image-picker/image-picker-data.server";
import { ImageSearchPanel } from "@/features/image-picker/image-search-panel";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * /dev/image-picker — หาภาพจาก Pixabay ให้คำ/สถานที่ (dev-only: production ตอบ 404)
 * URL: ?stage=<stage-slug>&lesson=<lesson-slug>&item=<id> หรือ ?place=<place-slug>&item=<id>
 */

export const metadata: Metadata = { robots: { index: false, follow: false } };

type SearchParams = Record<string, string | string[] | undefined>;

const PATH = "/dev/image-picker";

function single(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value : undefined;
}

/** ชนิด props เขียนเอง (ไม่ใช้ PageProps<"/…/dev/…">) — production ไม่ build ไฟล์ .dev.tsx จึงไม่มี type ของ route นี้ (12.3.2) */
type DevPageProps = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ImagePickerPage({ params, searchParams }: DevPageProps) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("devImagePicker");

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4 md:p-8">
      <header className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-bold">{t("title")}</h1>
        <p className="text-sm text-muted-foreground">{t("devOnly")}</p>
      </header>
      <Suspense fallback={<p className="text-sm text-muted-foreground">{t("loading")}</p>}>
        <PickerContent searchParams={searchParams} locale={locale} />
      </Suspense>
    </div>
  );
}

async function PickerContent({ searchParams, locale }: { searchParams: Promise<SearchParams>; locale: "th" | "en" }) {
  const t = await getTranslations("devImagePicker");
  const sp = await searchParams;
  const stage = single(sp.stage);
  const lesson = single(sp.lesson);
  const place = single(sp.place);
  // ?covers=stages = ภาพประจำ Stage ทั้ง 8 (6.8.4)
  const stageCovers = single(sp.covers) === "stages";
  const itemId = single(sp.item);

  const [index, existingImages] = await Promise.all([loadPickerIndex(), loadVocabImages()]);
  const items = stageCovers
    ? await loadStageItems()
    : place
      ? await loadPlaceItems(place)
      : stage && lesson
        ? await loadLessonItems(stage, lesson)
        : null;
  const baseQuery: Record<string, string> = stageCovers ? { covers: "stages" } : place ? { place } : stage && lesson ? { stage, lesson } : {};
  const selected = items?.find((item) => item.id === itemId);
  const hasSelection = Boolean(stage || lesson || place || stageCovers);

  return (
    <div className="flex flex-col gap-4">
      <nav aria-label={t("chooseSource")} className="flex flex-col gap-3 rounded-2xl border bg-card p-4">
        {index.stages.map((s) => (
          <div key={s.slug} className="flex flex-col gap-2">
            <h2 className="text-sm font-semibold">{t("stageLessons", { number: s.number })}</h2>
            <ul className="flex flex-wrap gap-1">
              {s.lessons.map((l) => (
                <li key={l.slug}>
                  <Chip
                    href={{ pathname: PATH, query: { stage: s.slug, lesson: l.slug } }}
                    active={stage === s.slug && lesson === l.slug}
                  >
                    {l.number}. {l.title[locale]}
                  </Chip>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="flex flex-col gap-2">
          <h2 className="text-sm font-semibold">{t("stageCovers")}</h2>
          <ul className="flex flex-wrap gap-1">
            <li>
              <Chip href={{ pathname: PATH, query: { covers: "stages" } }} active={stageCovers}>
                {t("stageCoversAll")}
              </Chip>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-sm font-semibold">{t("places")}</h2>
          <ul className="flex flex-wrap gap-1">
            {index.places.map((p) => (
              <li key={p.slug}>
                <Chip href={{ pathname: PATH, query: { place: p.slug } }} active={place === p.slug}>
                  {p.name[locale]}
                </Chip>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {items === null && hasSelection && (
        <p role="alert" className="text-sm text-destructive">
          {t("notFound")}
        </p>
      )}
      {items === null && !hasSelection && <p className="text-sm text-muted-foreground">{t("choosePrompt")}</p>}

      {items && <ItemList items={items} baseQuery={baseQuery} selectedId={selected?.id} />}
      {items && !selected && <p className="text-sm text-muted-foreground">{t("chooseItem")}</p>}
      {selected && (
        <ImageSearchPanel
          key={selected.id}
          label={selected.label}
          hint={selected.hint}
          defaultQuery={selected.query}
          itemId={selected.id}
          target={stageCovers ? { kind: "stage" } : place ? { kind: "place", place } : { kind: "vocab", stage: stage ?? "", lesson: lesson ?? "" }}
          needsAi={selected.needsAi}
          currentImageId={selected.imageId}
          voice={selected.voice}
          existingImages={existingImages}
        />
      )}
    </div>
  );
}

async function ItemList({
  items,
  baseQuery,
  selectedId,
}: {
  items: PickerItem[];
  baseQuery: Record<string, string>;
  selectedId?: string;
}) {
  const t = await getTranslations("devImagePicker");
  // ยังไม่มีภาพขึ้นก่อน (spec: แสดงรายการที่ยังไม่มีภาพ) — ที่มีแล้วยังกดดู/ค้นใหม่ได้
  const sorted = [...items].sort((a, b) => Number(Boolean(a.imageId)) - Number(Boolean(b.imageId)));
  const done = items.filter((item) => item.imageId).length;

  return (
    <section className="flex flex-col gap-2" aria-labelledby="picker-items-title">
      <h2 id="picker-items-title" className="text-sm font-semibold">
        {t("itemsTitle", { done, total: items.length })}
      </h2>
      <ul className="flex flex-wrap gap-1">
        {sorted.map((item) => (
          <li key={item.id}>
            <Chip href={{ pathname: PATH, query: { ...baseQuery, item: item.id } }} active={item.id === selectedId}>
              {item.imageId ? (
                <CheckIcon className="size-3.5" role="img" aria-label={t("hasImage")} />
              ) : item.needsAi ? (
                <SparklesIcon className="size-3.5" role="img" aria-label={t("needsAiBadge")} />
              ) : (
                <ImageOffIcon className="size-3.5" role="img" aria-label={t("noImage")} />
              )}
              {item.label}
            </Chip>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Chip({
  href,
  active,
  children,
}: {
  href: { pathname: string; query: Record<string, string> };
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex min-h-9 items-center gap-1 rounded-full border px-3 text-sm transition-colors hover:bg-muted",
        active && "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
      )}
    >
      {children}
    </Link>
  );
}
