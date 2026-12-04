import type { Metadata } from "next";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { FONT_SIZE_INIT_SCRIPT } from "@/components/layout/font-size";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNavbar } from "@/components/layout/site-navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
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

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${notoSansThai.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* ขนาดตัวอักษรที่ผู้ใช้เลือก (data-font-size) ก่อนวาดหน้า — ไม่กระพริบ · suppressHydrationWarning ที่ <html> ครอบ attribute นี้ด้วย */}
        <script dangerouslySetInnerHTML={{ __html: FONT_SIZE_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>
          <ThemeProvider>
            <SiteNavbar />
            <div className="flex flex-1">
              <AppSidebar />
              <div className="flex min-w-0 flex-1 flex-col">
                {/* tabIndex -1: ให้ skip link ย้าย focus มาที่เนื้อหาได้จริง (screen reader ประกาศ) */}
                <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
                  {children}
                </main>
                <SiteFooter />
              </div>
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
