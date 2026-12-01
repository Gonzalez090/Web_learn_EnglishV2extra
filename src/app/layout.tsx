import type { Metadata } from "next";
import { Inter, Noto_Sans_Thai } from "next/font/google";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { APP_NAME, LAYOUT_TEXT } from "@/components/layout/navigation.constants";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNavbar } from "@/components/layout/site-navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";

import "./globals.css";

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

// TODO(1.7): metadata + lang มาจาก i18n ตามภาษาที่เลือก
export const metadata: Metadata = {
  title: APP_NAME,
  description: LAYOUT_TEXT.footerNote,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${inter.variable} ${notoSansThai.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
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
      </body>
    </html>
  );
}
