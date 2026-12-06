"use client";

import { Dialog } from "@base-ui/react/dialog";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CompassIcon,
  MicIcon,
  PlayIcon,
  RocketIcon,
  SparklesIcon,
  TargetIcon,
  TurtleIcon,
  Volume2Icon,
  XIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { IconTile } from "@/components/ui/icon-tile";
import { DailyGoalPicker } from "@/features/study-timer/daily-goal-picker";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * แนะนำการใช้งานครั้งแรก (spec หลักการใช้งาน ข้อ 1): เป้าเวลาต่อวัน → ปุ่มลำโพง/เต่า/ไมค์ → เข้าบทแรก · กดข้ามได้ทุกขั้น
 * mode "auto" (หน้าแรก): เปิดเองถ้ายังไม่เคยดูจบ/ข้าม · mode "button" (หน้าตั้งค่า): ปุ่ม "ดูแนะนำการใช้งานอีกครั้ง"
 * สถานะเก็บใน localStorage (wle.onboarding.v1 = "done") — DB (Settings.onboardingCompletedAt) sync ในเฟส 10.4
 * 6.8.7: แถบขั้น 3 ช่อง + ไอคอนประจำขั้น · ปุ่มตัวอย่างสีเดียวกับในบทเรียน (ฟัง = ฟ้าเต็ม, ฟังช้า = กรอบฟ้า, ไมค์ = สีพูด)
 */

const STORAGE_KEY = "wle.onboarding.v1";
const CHANGE_EVENT = "wle:onboarding-change";
const FIRST_LESSON_HREF = "/stage/01-baby/lesson/001-meet-the-family";
const STEPS = ["goal", "buttons", "start"] as const;
/** ไอคอนประจำขั้น (ตกแต่ง) — สีตามหน้าที่: เป้าเวลา = เหลือง, ปุ่ม = ฟ้า, เริ่ม = เขียว */
const STEP_ICON = {
  goal: { Icon: TargetIcon, tone: "bg-warning-soft text-warning-text" },
  buttons: { Icon: SparklesIcon, tone: "bg-primary-soft text-primary" },
  start: { Icon: RocketIcon, tone: "bg-success-soft text-success" },
} as const;
/** ปุ่มตัวอย่างในขั้น "ปุ่มที่จะเจอบ่อย" — หน้าตาเดียวกับปุ่มจริงในบทเรียน */
const BUTTON_SAMPLES = [
  { key: "listen", Icon: Volume2Icon, look: "bg-primary text-primary-foreground shadow-[0_3px_0_var(--primary-edge)]" },
  { key: "slow", Icon: TurtleIcon, look: "border-2 border-primary bg-card text-primary" },
  { key: "mic", Icon: MicIcon, look: "border-2 border-speak-foreground bg-speak-soft text-speak-foreground" },
] as const;

function readDone(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "done";
  } catch {
    return true; // เข้าถึง localStorage ไม่ได้ → ไม่เปิดเองทุกครั้งที่โหลดหน้า
  }
}

function markDone(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, "done");
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribeDone(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function OnboardingGuide({ mode }: { mode: "auto" | "button" }) {
  const t = useTranslations("onboarding");
  // server = "done" (ไม่ render ป๊อปอัปตอน prerender) → browser อ่านค่าจริง
  const done = useSyncExternalStore(subscribeDone, readDone, () => true);
  const [manualOpen, setManualOpen] = useState(false);
  const [step, setStep] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const open = mode === "auto" ? !done : manualOpen;

  // เปลี่ยนขั้น → focus หัวข้อ (ปุ่มที่กดอาจหายไป)
  useEffect(() => {
    if (open) headingRef.current?.focus();
  }, [step, open]);

  function close() {
    markDone();
    setManualOpen(false);
    setStep(0);
  }

  const current = STEPS[step];
  const { Icon: StepIcon, tone: stepTone } = STEP_ICON[current];
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) close();
      }}
    >
      {mode === "button" && (
        <Dialog.Trigger
          // จอแคบ + ตัวอักษรใหญ่: ข้อความยาวขึ้นบรรทัดใหม่ได้ (ไม่ล้นจอ)
          render={<Button variant="outline" size="lg" className="h-auto min-h-12 max-w-full self-start py-2 text-center whitespace-normal" />}
          onClick={() => setManualOpen(true)}
        >
          <CompassIcon aria-hidden />
          {t("reopen")}
        </Dialog.Trigger>
      )}
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup
          initialFocus={headingRef}
          // หน้าแรกไม่มีปุ่มเปิด → ปิดแล้ว focus ไปที่เนื้อหาหลัก (Base UI เลือกตัวแรกที่กดได้ใน main = ปุ่ม "เริ่มบทแรก") · หน้าตั้งค่า = กลับปุ่มที่กดเปิด
          finalFocus={mode === "auto" ? () => document.getElementById("main-content") : true}
          className="fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col gap-4 overflow-y-auto rounded-[1.75rem] border bg-popover p-5 text-popover-foreground shadow-[0_24px_60px_rgb(16_24_40/0.25)] outline-none md:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              {/* แถบขั้น (ตกแต่ง — ข้อความ "ขั้นที่ x จาก 3" ด้านล่างบอกแล้ว) */}
              <div aria-hidden className="flex max-w-40 gap-1.5">
                {STEPS.map((key, i) => (
                  <span key={key} className={cn("h-2 flex-1 rounded-full", i <= step ? "bg-primary" : "bg-muted")} />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">{t("stepOf", { current: step + 1, total: STEPS.length })}</p>
            </div>
            <Dialog.Close render={<Button variant="ghost" className="shrink-0 px-3" />}>
              <XIcon aria-hidden />
              {t("skip")}
            </Dialog.Close>
          </div>

          <IconTile tone={cn("size-14 rounded-2xl [&_svg]:size-7", stepTone)}>
            <StepIcon />
          </IconTile>

          <Dialog.Title
            ref={headingRef}
            tabIndex={-1}
            className="rounded-md font-heading text-2xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {t(`${current}.title`)}
          </Dialog.Title>
          <Dialog.Description className="text-base text-muted-foreground">{t(`${current}.body`)}</Dialog.Description>

          {current === "goal" && <DailyGoalPicker showIcon={false} />}
          {current === "buttons" && (
            <ul className="flex flex-col gap-3">
              {BUTTON_SAMPLES.map(({ key, Icon, look }) => (
                <li key={key} className="flex items-center gap-4 rounded-2xl border bg-muted/60 p-3">
                  <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-full", look)}>
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-base font-semibold">{t(`buttons.${key}.name`)}</span>
                    <span className="text-base text-muted-foreground">{t(`buttons.${key}.what`)}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-3">
            {step > 0 && (
              <Button variant="outline" size="lg" onClick={() => setStep(step - 1)}>
                <ArrowLeftIcon aria-hidden />
                {t("back")}
              </Button>
            )}
            {current === "start" ? (
              <Link href={FIRST_LESSON_HREF} onClick={close} className={cn(buttonVariants({ size: "lg", className: "flex-1" }))}>
                <PlayIcon aria-hidden />
                {t("start.cta")}
              </Link>
            ) : (
              <Button size="lg" className="flex-1" onClick={() => setStep(step + 1)}>
                {t("next")}
                <ArrowRightIcon aria-hidden />
              </Button>
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
