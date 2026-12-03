import { ExternalLinkIcon, ImageIcon, Volume2Icon } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { type ImageCredit, loadImageCredits } from "@/features/media/image-credits.server";
import { routing } from "@/i18n/routing";

/**
 * /credits — เครดิตภาพทั้งหมดจาก content/image-manifest.json + เครดิตเสียง TTS (spec "ระบบหาภาพจาก Pixabay API")
 * ไม่ต้อง login · static (อ่าน manifest ตอน build)
 */

/** ระบบเสียงที่โปรเจกต์รองรับ (content/voices.json มีเสียงของทั้ง 2 ระบบ) */
const TTS_CREDITS = [
  { key: "google", name: "Google Cloud Text-to-Speech", url: "https://cloud.google.com/text-to-speech" },
  { key: "kokoro", name: "Kokoro-82M (hexgrad)", url: "https://huggingface.co/hexgrad/Kokoro-82M" },
] as const;

const PIXABAY_URL = "https://pixabay.com/";
const PIXABAY_LICENSE_URL = "https://pixabay.com/service/license-summary/";

export async function generateMetadata({ params }: PageProps<"/[locale]/credits">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "credits" });
  return { title: t("metaTitle"), description: t("intro") };
}

export default async function CreditsPage({ params }: PageProps<"/[locale]/credits">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("credits");
  const groups = loadImageCredits();
  const total = groups.reduce((sum, group) => sum + group.images.length, 0);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4 md:p-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-2xl font-bold">{t("title")}</h1>
        <p className="text-muted-foreground">{t("intro")}</p>
      </header>

      <section aria-labelledby="credits-images" className="flex flex-col gap-4 rounded-2xl border bg-card p-4 text-card-foreground md:p-6">
        <h2 id="credits-images" className="flex items-center gap-2 font-heading text-xl font-bold">
          <ImageIcon className="size-5" aria-hidden />
          {t("imagesTitle", { count: total })}
        </h2>
        <p className="text-sm text-muted-foreground">
          {t.rich("pixabayNote", {
            pixabay: (chunks) => <ExternalLink href={PIXABAY_URL}>{chunks}</ExternalLink>,
            license: (chunks) => <ExternalLink href={PIXABAY_LICENSE_URL}>{chunks}</ExternalLink>,
          })}
        </p>
        {total === 0 && <p>{t("noImages")}</p>}
        {groups.map(({ group, images }) => (
          <section key={group} aria-labelledby={`credits-group-${group}`} className="flex flex-col gap-2">
            <h3 id={`credits-group-${group}`} className="font-semibold">
              {t(`groups.${group}`)} <span className="font-normal text-muted-foreground">({images.length})</span>
            </h3>
            <ul className="flex flex-col divide-y">
              {images.map((image) => (
                <li key={image.id} className="flex flex-wrap items-baseline gap-x-2 py-2">
                  <span className="font-medium">{image.id}</span>
                  <span className="text-muted-foreground">
                    <ImageSource source={image.source} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>

      <section aria-labelledby="credits-audio" className="flex flex-col gap-4 rounded-2xl border bg-card p-4 text-card-foreground md:p-6">
        <h2 id="credits-audio" className="flex items-center gap-2 font-heading text-xl font-bold">
          <Volume2Icon className="size-5" aria-hidden />
          {t("audioTitle")}
        </h2>
        <p className="text-sm text-muted-foreground">{t("audioNote")}</p>
        <ul className="flex flex-col divide-y">
          {TTS_CREDITS.map((tts) => (
            <li key={tts.key} className="flex flex-col gap-1 py-2">
              <ExternalLink href={tts.url}>{tts.name}</ExternalLink>
              <span className="text-muted-foreground">{t(`tts.${tts.key}`)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

async function ImageSource({ source }: { source: ImageCredit["source"] }) {
  const t = await getTranslations("credits.source");
  switch (source.provider) {
    case "pixabay":
      return t.rich("pixabay", {
        author: source.author,
        link: (chunks) => <ExternalLink href={source.pageUrl}>{chunks}</ExternalLink>,
      });
    case "ai":
      return t("ai", { tool: source.tool });
    case "own":
      return t("own", { author: source.author });
    case "other":
      return t.rich("other", {
        author: source.author,
        license: source.license,
        link: (chunks) => <ExternalLink href={source.pageUrl}>{chunks}</ExternalLink>,
      });
  }
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-medium text-primary underline underline-offset-4 hover:no-underline"
    >
      {children}
      <ExternalLinkIcon className="size-3.5" aria-hidden />
    </a>
  );
}
