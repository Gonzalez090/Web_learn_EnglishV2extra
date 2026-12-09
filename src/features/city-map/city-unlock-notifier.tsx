"use client";

import { Toast } from "@base-ui/react/toast";
import { ArrowRightIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

import { isFocusRoute } from "@/components/layout/navigation.constants";
import { loadCompletedLessons } from "@/features/progress/load-progress";
import { Link, usePathname } from "@/i18n/navigation";

import { type CityPlace, PLACE_ICON } from "./city-map-view";
import {
  newlyUnlockedPlaces,
  reachedStage,
  type StageLesson,
} from "./place-status";

/**
 * toast ปลดล็อกสถานที่ (spec "แผนที่เมือง" · 9.5): เมื่อ stage ที่ไปถึงทำให้สถานที่เปิด (ฟังได้) หรือถึง speakStage (พูดได้)
 * ตรวจตอนเปิดเว็บ + ทุกครั้งที่ออกจากหน้าเต็มจอ (บทเรียน/เกม — ที่ที่ stage เปลี่ยนได้) · ไม่ตรวจระหว่างอยู่ในบทเรียน (ไม่รบกวน)
 * เทียบกับ stage ที่แจ้งล่าสุดในเครื่อง (localStorage) · ครั้งแรกในเครื่องนี้ = จดค่าเฉยๆ ไม่แจ้งย้อนหลัง · เก็บค่าสูงสุด (ออกจากระบบแล้ว stage ลด ไม่แจ้งซ้ำ)
 * ภาพสถานที่ยังไม่มีใน content → ไอคอนประจำสถานที่ · มีปุ่มไปหน้าสถานที่ + ปิด · Base UI Toast (ประกาศให้ screen reader แบบสุภาพ)
 */

const SEEN_STAGE_STORAGE_NAME = "wle.city.seen-stage.v1";
const TOAST_MS = 10_000;

type NotifierPlace = Pick<
  CityPlace,
  "slug" | "name" | "unlockStage" | "speakStage"
>;
type ToastData = { slug: CityPlace["slug"] };

function readSeenStage(): number | null {
  try {
    const value = Number(window.localStorage.getItem(SEEN_STAGE_STORAGE_NAME));
    return Number.isInteger(value) && value >= 1 ? value : null;
  } catch {
    return null;
  }
}

function writeSeenStage(stage: number) {
  try {
    window.localStorage.setItem(SEEN_STAGE_STORAGE_NAME, String(stage));
  } catch {
    // โหมดส่วนตัว/พื้นที่เต็ม — ไม่แจ้งก็ไม่เป็นไร
  }
}

export function CityUnlockNotifier(props: {
  places: readonly NotifierPlace[];
  lessons: readonly StageLesson[];
}) {
  return (
    <Toast.Provider>
      <UnlockChecker {...props} />
      <Toast.Portal>
        <Toast.Viewport className="fixed right-3 bottom-24 left-3 z-50 flex flex-col gap-2 outline-none md:right-6 md:bottom-6 md:left-auto md:w-96">
          <UnlockToasts />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

function UnlockChecker({
  places,
  lessons,
}: {
  places: readonly NotifierPlace[];
  lessons: readonly StageLesson[];
}) {
  const t = useTranslations("cityMap.unlockToast");
  const pathname = usePathname();
  const { add } = Toast.useToastManager<ToastData>();
  const focus = isFocusRoute(pathname);

  // กันรันซ้ำด้วย active อย่างเดียว (StrictMode/Activity รัน effect ซ้ำได้ — แชททดสอบ 9.5: ref กันซ้ำทำให้รอบโหลดหน้าไม่ทำงานเลย)
  useEffect(() => {
    if (focus) return;
    let active = true;
    void loadCompletedLessons().then((completed) => {
      if (!active) return;
      const stage = reachedStage(lessons, completed);
      const seen = readSeenStage();
      if (seen === null || stage > seen) writeSeenStage(stage);
      if (seen === null) return;
      for (const { place, kind } of newlyUnlockedPlaces(places, seen, stage)) {
        add({
          title: t(`${kind}Title`, { place: place.name }),
          description: t(`${kind}Body`),
          timeout: TOAST_MS,
          data: { slug: place.slug },
        });
      }
    });
    return () => {
      active = false;
    };
  }, [focus, places, lessons, add, t]);

  return null;
}

function UnlockToasts() {
  const t = useTranslations("cityMap.unlockToast");
  const { toasts, close } = Toast.useToastManager<ToastData>();
  return toasts.map((toast) => {
    const slug = toast.data?.slug;
    const Icon = slug ? PLACE_ICON[slug] : null;
    return (
      <Toast.Root
        key={toast.id}
        toast={toast}
        className="surface flex items-start gap-3 p-4 shadow-float"
      >
        {Icon && (
          <span
            aria-hidden
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary [&_svg]:size-6"
          >
            <Icon />
          </span>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <Toast.Title className="font-heading text-base font-bold" />
          <Toast.Description className="text-sm text-muted-foreground" />
          {slug && (
            <Link
              href={`/place/${slug}`}
              // กดไปดูแล้วปิด toast เลย (แชททดสอบ: ค้างจนหมด 10 วิ)
              onClick={() => close(toast.id)}
              className="mt-1 inline-flex min-h-11 items-center gap-1 self-start rounded-lg font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t("cta")}
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          )}
        </div>
        <Toast.Close
          aria-label={t("close")}
          className="-mt-1 -mr-1 inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
        >
          <XIcon className="size-5" aria-hidden />
        </Toast.Close>
      </Toast.Root>
    );
  });
}
