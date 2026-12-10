import type { Metadata } from "next";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import Script from "next/script";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { FONT_SIZE_INIT_SCRIPT } from "@/components/layout/font-size";
import { FontSizeSync } from "@/components/layout/font-size-sync";
import { DockSpacer, HideInFocus } from "@/components/layout/hide-in-focus";
import { MobileDock } from "@/components/layout/mobile-dock";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNavbar } from "@/components/layout/site-navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { loadPlaces, stageLessons } from "@/features/city-map/city-map.server";
import { CityUnlockNotifier } from "@/features/city-map/city-unlock-notifier";
import { BreakReminderDialog } from "@/features/study-timer/break-reminder-dialog";
import { routing } from "@/i18n/routing";

import "../globals.css";

// Inter = ตัวอังกฤษ, Noto Sans Thai = ตัวไทย (ลำดับ fallback กำหนดใน globals.css → --font-sans)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai"],
  display: "swap",
});

// สร้างหน้าแบบ static ของทุก locale ตอน build (จำเป็นกับ cacheComponents + setRequestLocale)
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "metadata" });
  return { title: t("title"), description: t("description") };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const tLayout = await getTranslations("layout");
  // toast ปลดล็อกสถานที่ (9.5): ข้อมูลย่อจาก content (static) — ตัวแจ้งเตือนตรวจ stage ฝั่ง browser
  const unlockPlaces = loadPlaces().map(({ slug, name, unlockStage, speakStage }) => ({ slug, name: name[locale], unlockStage, speakStage }));

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${notoSansThai.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        {/* ขนาดตัวอักษรที่ผู้ใช้เลือก (data-font-size) ก่อนวาดหน้า — ไม่กระพริบ · suppressHydrationWarning ที่ <html> ครอบ attribute นี้ด้วย
            next/script beforeInteractive (แทน <script> ใน <head>): Next ใส่ใน HTML จาก server เอง — React ไม่ต้องวาด <script> ฝั่ง client
            (แชททดสอบ: หน้า 404 มี console "Encountered a script tag…") · FontSizeSync ตั้งซ้ำหลังโหลด/เปลี่ยนหน้า */}
        <Script id="font-size-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: FONT_SIZE_INIT_SCRIPT }} />
        <FontSizeSync />
        <NextIntlClientProvider>
          <ThemeProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:bg-primary focus:px-3 focus:text-primary-foreground"
            >
              {tLayout("skipToContent")}
            </a>
            {/* 6.8.2: คอม = sidebar · มือถือ = แถบบน + แถบเมนูลอยล่าง · หน้าบทเรียน = โหมดเต็มจอ (HideInFocus ซ่อนเมนูทั้งหมด) */}
            <HideInFocus>
              <SiteNavbar />
            </HideInFocus>
            <div className="flex flex-1">
              <HideInFocus>
                <AppSidebar />
              </HideInFocus>
              <div className="flex min-w-0 flex-1 flex-col">
                {/* tabIndex -1: ให้ skip link ย้าย focus มาที่เนื้อหาได้จริง (screen reader ประกาศ) */}
                <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
                  {children}
                </main>
                <HideInFocus>
                  <SiteFooter />
                </HideInFocus>
                <DockSpacer />
              </div>
            </div>
            <HideInFocus>
              <MobileDock />
            </HideInFocus>
            <CityUnlockNotifier places={unlockPlaces} lessons={stageLessons()} />
            <BreakReminderDialog />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
