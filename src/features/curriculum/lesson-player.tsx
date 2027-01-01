"use client";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  ClockIcon,
  EarIcon,
  Gamepad2Icon,
  Loader2Icon,
  LockIcon,
  LogOutIcon,
  MicIcon,
  PencilLineIcon,
  PlayIcon,
  WholeWordIcon,
  XIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { stopAllAudio } from "@/features/audio/audio-player";
import { DialoguePlayer } from "@/features/dialogue/dialogue-player";
import { saveLessonAnswers } from "@/features/daily-review/save-answers";
import type { DialogueLearnerResult, DialogueTurnView } from "@/features/dialogue/dialogue-view";
import { LessonGames, planLessonGames } from "@/features/games/lesson-games";
import { GameResult } from "@/features/games/shared/game-result";
import { type GameAnswer, summarizeAnswers } from "@/features/games/shared/game-scoring";
import { lessonKey, loadCompletedLessons } from "@/features/progress/load-progress";

import { isLessonUnlocked, type UnlockContext } from "./lesson-lock";
import { type LessonGameResult, saveGameResults } from "@/features/progress/save-game-results";
import { saveLessonResult, type SaveLessonResultOutcome } from "@/features/progress/save-lesson-result";
import { isSpeechRecognitionSupported } from "@/features/speech/speech-recognizer";
import { VolumeButton } from "@/features/audio/volume-button";
import { StudyTimerBadge } from "@/features/study-timer/study-timer-badge";
import { VocabCard } from "@/features/vocab/vocab-card";
import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import type { Skill } from "./content.schema";
import { LessonFinish } from "./lesson-finish";
import type { LessonListening, LessonOpinion, LessonReading, LessonStory, LessonWriting } from "./lesson.schema";
import {
  buildLessonSteps,
  lessonSectionsOf,
  LISTEN_SECTION_SCORE,
  positionInSection,
  type SpeakResult,
  speakSectionScore,
  summarizeSpeak,
} from "./lesson-steps";
import { SpeakChoice } from "./speak-choice";

/**
 * หน้าบทเรียน (spec "UI/UX" + "หลักการใช้งาน"): หน้าแนะนำบท → ทีละข้อ (progress bar + ตัวจับเวลา) → จบบท
 * ไม่ไปข้อถัดไปเองจนกว่าผู้ใช้กด "ต่อไป" · ย้อนกลับได้ · เปลี่ยนข้อ = หยุดเสียงที่ค้าง + ย้าย focus ไปหัวข้อของข้อใหม่
 * เรียนครบ → หน้า "เรียนครบแล้ว" → ปุ่มเด่น "เล่นเกม" → เกมของบท (7.2.4 · หลักการใช้งาน ข้อ 6) → หน้าผลเกม
 *   บทนับว่าจบ (บันทึกผลต่อทักษะ: บัญชี หรือในเครื่องถ้ายังไม่ login) เมื่อเล่นเกมครบเท่านั้น · บทไม่มีเกมที่เล่นได้ → บันทึกตอนเรียนครบ (แบบเดิม)
 *   บทที่จบแล้ว: หน้าแนะนำบทมีปุ่ม "เล่นเกมของบทนี้" (เล่นเกมอย่างเดียว ไม่บันทึกผลบทซ้ำ)
 * ส่วนพูด: การ์ด + ข้อพูด (SpeechCheck) — "ไปต่อ" ของข้อพูดพาไปข้อถัดไป (แถบล่างไม่มี "ต่อไป" ในส่วนนี้)
 *   ไมค์ใช้ไม่ได้ (ข้ามด้วยเหตุ unavailable) → ข้อนี้และข้อพูดที่เหลือของบทเปลี่ยนเป็นโหมดกดเลือก (SpeakChoice)
 * บทสนทนา (8.3 · ผู้ใช้เลือก 2026-12-09): เรียนคำครบ → บทสนทนา (ถ้าบทมี) → เกม → หน้าสรุป · บทไม่มีบทสนทนา = ข้ามไปเกมเหมือนเดิม
 *   นับเวลาเรียนต่อระหว่างบทสนทนา · ผลพูดในบทสนทนายังไม่บันทึก (ทบทวน/AnswerLog เฟส 10) · จบบทยังนับเมื่อเล่นเกมครบ
 */

type Phase = "intro" | "steps" | "dialogue" | "finished" | "games" | "result";

export type LessonPlayerProps = {
  stage: number;
  lessonSlug: string;
  stageLabel: string;
  title: string;
  situation: string;
  isReview: boolean;
  minutes: number;
  skills: Skill[];
  cards: VocabCardData[];
  textMode: VocabTextMode;
  nextLessonHref: string | null;
  /** false = ไม่บันทึกผล (หน้า /dev/ui-preview) */
  saveResults?: boolean;
  /** id เกมของบท (lesson.games) — ไม่ใส่ = ไม่มีเกม */
  games?: readonly string[];
  /** เลขบทใน stage — เลือกเกมแบบสลับตามบท (planGameWords) */
  lessonNumber?: number;
  /** คำของบทนี้และบทก่อนหน้า (ตัวหลอกของเกมรูป) */
  gamePool?: VocabCardData[];
  /** เรื่องสั้นของบท (lesson.story · Stage 5+) → Story Quiz เล่นท้ายเกมของบท (13.5.0b) · ไม่ใส่ = ไม่มี */
  story?: LessonStory;
  /** สิ่งที่อ่านจริงของบท (lesson.reading · Stage 6+) → Read the Situation เล่นท้ายเกมของบท (13.6.0) · ไม่ใส่ = ไม่มี */
  reading?: LessonReading;
  /** เรื่องฟังยาวของบท (lesson.listening · Stage 7+) → Listening Comprehension เล่นท้ายเกมของบท (13.7.0) · ไม่ใส่ = ไม่มี */
  listening?: LessonListening;
  /** คำถามความเห็นของบท (lesson.opinion · Stage 7+) → Opinion Speaking เล่นท้ายสุด (13.7.0b) · ไม่ใส่ = ไม่มี */
  opinion?: LessonOpinion;
  /** หัวข้อเขียนสั้นของบท (lesson.writing · Stage 7+) → Short Writing เล่นท้ายสุด (13.7.0c) · ไม่ใส่ = ไม่มี */
  writing?: LessonWriting;
  /** บทสนทนาของบท (content/dialogues — 8.3) · ไม่ใส่/ว่าง = ไม่มี (ข้ามไปเกม) */
  dialogue?: DialogueTurnView[];
  /** ล็อก stage/บท (13.3.2b) — ไม่ใส่ = ไม่ตรวจ (หน้า /dev/ui-preview) · บทที่ล็อก: ไม่มีปุ่มเริ่มเรียน */
  unlock?: UnlockContext;
  /** ลิงก์แผนที่บทของ stage นี้ (ปุ่มกลับเมื่อบทยังล็อก) */
  mapHref?: string;
  /** ปลายทางปุ่มออก/กลับหน้าหลัก (ค่าเริ่ม "/") — หน้า dev ui-preview ส่งรายการบทของ stage (13.3.4a2) */
  exitHref?: string;
};

const SKILL_ICON = { LISTEN: EarIcon, SPEAK: MicIcon, READ: BookOpenIcon, WRITE: PencilLineIcon } as const;
/** ทักษะที่ฝึกผ่านตัวหนังสือบนการ์ดและเกม (ไม่มีส่วนแยกในหน้าบท) — แสดงเป็นชิปด้วยให้เห็นว่าบทนี้ฝึกอ่าน/เขียน (Stage 4+ · 13.4.2b) */
const CARD_AND_GAME_SKILLS = ["READ", "WRITE"] as const;

/** ระยะเผื่อเหนือแถบปุ่มติดล่าง (px) ตอนเลื่อนหา element ที่ได้ focus */
const STICKY_BAR_SCROLL_GAP = 16;

export function LessonPlayer(props: LessonPlayerProps) {
  const { stage, lessonSlug, cards, textMode } = props;
  const exitHref = props.exitHref ?? "/";
  const t = useTranslations("lesson");
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [saveStatus, setSaveStatus] = useState<SaveLessonResultOutcome | "saving" | null>(null);
  // XP จบบทที่บัญชีได้จริง (แสดงรวมในหน้าสรุปรวม — แชททดสอบ: บัญชีได้ +400 แต่หน้าแสดง +390) · "pending" = กำลังบันทึก
  const [lessonXp, setLessonXp] = useState<number | "pending">(0);
  const [elapsed, setElapsed] = useElapsedSeconds(phase === "steps" || phase === "dialogue");
  const [speakResults, setSpeakResults] = useState<Record<string, SpeakResult>>({});
  /** null = ใช้ไมค์ได้ · unsupported = เบราว์เซอร์ไม่รองรับ (รู้ตั้งแต่เริ่ม) · mic = ไมค์ใช้ไม่ได้ (ไม่อนุญาต/ไม่มี/ถูกใช้อยู่) */
  const [micUnavailable, setMicUnavailable] = useState<"unsupported" | "mic" | null>(null);
  /** เพิ่มเมื่ออยากย้าย focus ไปหัวข้อโดยที่ข้อไม่เปลี่ยน (ข้อพูด → โหมดกดเลือก) */
  const [focusTick, setFocusTick] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const focusPending = useRef(false);
  /** เปลี่ยนค่า = เล่นเกมชุดใหม่ (mount ใหม่ สุ่มใหม่) */
  const [gameRun, setGameRun] = useState(0);
  const [gameAnswers, setGameAnswers] = useState<GameAnswer[]>([]);
  /** XP ที่บัญชีได้จริงจากเกมรอบนี้ (null = ยังไม่รู้/ไม่ได้ login → หน้าผลแสดง XP ตามกติกา) */
  const [gameXp, setGameXp] = useState<number | "pending" | null>(null);
  const [gameSaveStatus, setGameSaveStatus] = useState<"saving" | "account" | null>(null);
  /** true = รอบเกมนี้ต่อจากการเรียน → จบเกมแล้วบันทึกผลบท · false = เล่นเกมอย่างเดียว (บทที่จบแล้ว / เล่นอีกครั้ง) */
  const [gamesAfterLearning, setGamesAfterLearning] = useState(false);
  const [lessonDone, setLessonDone] = useState(false);
  /** checking = กำลังโหลดว่าจบบทไหนแล้ว · locked = บทนี้ยังล็อก (13.3.2b) */
  const [lockState, setLockState] = useState<"checking" | "open" | "locked">(props.unlock && props.saveResults !== false ? "checking" : "open");
  /** ผลเทิร์นผู้เรียนในบทสนทนารอบนี้ — ref (บทไม่มีเกมบันทึกทันทีหลังบทสนทนา ก่อน state อัปเดต) · ส่งไปทบทวนตอนบันทึกผลบท (10.1.2) */
  const dialogueResults = useRef<DialogueLearnerResult[]>([]);
  const hasDialogue = (props.dialogue?.length ?? 0) > 0;
  const gamePlan = planLessonGames(props.games ?? [], cards, { number: props.lessonNumber ?? 1, isReview: props.isReview }, { story: props.story, reading: props.reading, listening: props.listening, opinion: props.opinion, writing: props.writing });
  const gamePool = props.gamePool ?? cards;

  // บทนี้จบแล้วหรือยัง (บัญชี + ในเครื่อง) → หน้าแนะนำบทแสดงปุ่ม "เล่นเกมของบทนี้"
  useEffect(() => {
    if (props.saveResults === false) return;
    let cancelled = false;
    const unlock = props.unlock;
    void loadCompletedLessons().then((done) => {
      if (cancelled) return;
      setLessonDone(done.has(lessonKey(stage, lessonSlug)));
      if (unlock) setLockState(isLessonUnlocked(unlock, lessonSlug, done) ? "open" : "locked");
    });
    return () => {
      cancelled = true;
    };
  }, [stage, lessonSlug, props.saveResults, props.unlock]);

  const cardsById = new Map(cards.map((card) => [card.id, card]));
  const steps = buildLessonSteps(props.skills, cards.map((card) => card.id));
  const step = steps[index];
  const card = step ? cardsById.get(step.cardId) : undefined;

  // ข้อ/หน้าเปลี่ยนจากการกดปุ่ม → focus หัวข้อใหม่ (ปุ่มที่กดอาจหายไป focus จะได้ไม่หลุดไป body)
  useEffect(() => {
    if (!focusPending.current) return;
    focusPending.current = false;
    headingRef.current?.focus();
  }, [phase, index, focusTick]);

  // ระหว่างเรียนมีแถบปุ่มติดล่างจอ → กันที่ให้ตอนเลื่อนหา element ที่ได้ focus (Tab) ไม่ให้ถูกแถบบัง (WCAG 2.4.11)
  // ความสูงแถบวัดจริง (1–2 แถวตามขนาดตัวอักษร/ความกว้างจอ)
  useEffect(() => {
    if (phase !== "steps") return;
    const root = document.documentElement;
    const bar = barRef.current;
    const update = () => {
      root.style.scrollPaddingBottom = `${(bar?.offsetHeight ?? 0) + STICKY_BAR_SCROLL_GAP}px`;
    };
    update();
    const observer = bar ? new ResizeObserver(update) : null;
    if (bar) observer?.observe(bar);
    return () => {
      observer?.disconnect();
      root.style.scrollPaddingBottom = "";
    };
  }, [phase]);

  function goTo(nextPhase: Phase, nextIndex: number) {
    stopAllAudio();
    focusPending.current = true;
    setPhase(nextPhase);
    setIndex(nextIndex);
  }

  function start() {
    setElapsed(0);
    setSaveStatus(null);
    setSpeakResults({});
    dialogueResults.current = [];
    setMicUnavailable(isSpeechRecognitionSupported() ? null : "unsupported");
    goTo("steps", 0);
  }

  function finish(results: Record<string, SpeakResult>) {
    // มีบทสนทนา → บทสนทนาก่อนเกม (ผลพูดของการ์ดอยู่ใน speakResults แล้ว)
    if (hasDialogue) {
      goTo("dialogue", index);
      return;
    }
    afterLearning(results);
  }

  function afterLearning(results: Record<string, SpeakResult>) {
    // มีเกม → เข้าเกมทันที ไม่ต้องผ่านหน้า "เรียนครบทุกคำแล้ว" (ผู้ใช้สั่ง 2026-12-08) · บันทึกผลบทหลังเล่นเกมครบ (onGamesDone)
    if (gamePlan.length > 0) {
      startGames(true);
      return;
    }
    goTo("finished", index);
    saveLessonResults(results);
  }

  function startGames(afterLearning: boolean) {
    stopAllAudio();
    setGamesAfterLearning(afterLearning);
    setGameAnswers([]);
    setGameRun((value) => value + 1);
    setPhase("games");
  }

  function onGamesDone(results: LessonGameResult[]) {
    setGameAnswers(results.flatMap((result) => result.answers));
    setGameXp(null);
    setGameSaveStatus(null);
    goTo("result", index);
    if (props.saveResults === false) return;
    // ระหว่างบันทึก XP แสดง "…" → ได้ค่าจริงจากบัญชี / ไม่ login หรือพลาด = XP ตามกติกา (แชททดสอบ 7.2.4.2: +100 → +0 กระโดด)
    setGameXp("pending");
    if (gamesAfterLearning) {
      saveLessonResults(speakResults);
      setLessonDone(true);
    } else {
      setGameSaveStatus("saving");
    }
    // คะแนนเกม/XP เก็บเฉพาะในบัญชี (ยังไม่ login = ไม่บันทึก) · เล่นซ้ำ → ได้เฉพาะส่วนต่างเมื่อ XP ดีกว่าเดิม (server คิดให้)
    void saveGameResults(stage, lessonSlug, results).then(({ account, xpAwarded }) => {
      setGameXp(account ? xpAwarded : null);
      setGameSaveStatus(account ? "account" : null);
    });
  }

  function saveLessonResults(results: Record<string, SpeakResult>) {
    setLessonXp(0);
    if (props.saveResults === false) return;
    // 10.1.2: ผลการพูดรายข้อ (การ์ด + บทสนทนา) → ทบทวนประจำวัน (เฉพาะบัญชี · ไม่ login = ไม่บันทึก)
    void saveLessonAnswers({
      stage,
      lessonSlug,
      speak: Object.entries(results).map(([itemId, result]) => ({ itemId, result })),
      dialogue: dialogueResults.current.map(({ turnId, outcome }) => ({ turnId, outcome })),
    });
    const scores = lessonSectionsOf(steps).flatMap((skill) => {
      const score = skill === "LISTEN" ? LISTEN_SECTION_SCORE : speakSectionScore(summarizeSpeak(results));
      return score === null ? [] : [{ skill, score }];
    });
    if (scores.length === 0) return;
    setSaveStatus("saving");
    setLessonXp("pending");
    void Promise.all(scores.map(({ skill, score }) => saveLessonResult({ stage, lessonSlug, skill, score }))).then((outcomes) => {
      setSaveStatus(outcomes.every((outcome) => outcome.where === "account") ? "account" : "device");
      setLessonXp(outcomes.reduce((sum, outcome) => sum + outcome.xpAwarded, 0));
    });
  }

  function next(results = speakResults) {
    if (index === steps.length - 1) finish(results);
    else goTo("steps", index + 1);
  }

  function recordSpeak(cardId: string, result: SpeakResult) {
    const results = { ...speakResults, [cardId]: result };
    setSpeakResults(results);
    next(results);
  }

  // ระหว่างเรียน (6.8.6): ปุ่มออกเป็นไอคอนกากบาท (spec อนุญาตปุ่ม "ปิด" ไอคอนอย่างเดียว + aria-label + tooltip)
  const exitIcon = (
    <Link
      href={exitHref}
      aria-label={t("exit")}
      title={t("exit")}
      className={cn(buttonVariants({ variant: "outline", size: "icon", className: "shrink-0 bg-card" }))}
    >
      <XIcon aria-hidden />
    </Link>
  );

  const exitLink = (
    <Link href={exitHref} className={cn(buttonVariants({ variant: "ghost", size: "lg", className: "self-start" }))}>
      <LogOutIcon aria-hidden />
      {t("exit")}
    </Link>
  );

  if (phase === "dialogue" && props.dialogue) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col gap-4 p-4 md:p-8">
        <div className="flex items-center gap-3">
          {exitIcon}
          <span className="min-w-0 flex-1 text-sm font-semibold text-muted-foreground">{props.stageLabel}</span>
          <VolumeButton />
        </div>
        <DialoguePlayer
          headingRef={headingRef}
          turns={props.dialogue}
          textMode={textMode}
          onFinish={(results) => {
            dialogueResults.current = results;
            afterLearning(speakResults);
          }}
        />
      </div>
    );
  }

  if (phase === "games") {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col gap-4 p-4 md:p-8">
        <LessonGames key={gameRun} plan={gamePlan} pool={gamePool} textMode={textMode} exitHref={exitHref} onFinish={onGamesDone} />
      </div>
    );
  }

  if (phase === "result") {
    const summary = summarizeAnswers(gameAnswers);
    const byId = new Map([...gamePool, ...cards].map((item) => [item.id, item]));
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col gap-4 p-4 md:p-8">
        <GameResult
          headingRef={headingRef}
          summary={summary}
          wrongCards={summary.wrongItemIds.flatMap((id) => byId.get(id) ?? [])}
          textMode={textMode}
          nextLessonHref={props.nextLessonHref}
          homeHref={exitHref}
          onPlayAgain={() => startGames(false)}
          // ต่อจากการเรียน = สถานะบันทึกผลบท (บัญชี/ในเครื่อง) · เล่นเกมอย่างเดียว = สถานะบันทึกคะแนนเกม (เฉพาะบัญชี)
          saveStatus={gamesAfterLearning ? saveStatus : gameSaveStatus}
          xpAwarded={gameXp}
          lessonXp={gamesAfterLearning ? lessonXp : 0}
          // ต่อจากการเรียน = หน้าสรุปรวมจบบท (สถิติการเรียน + ผลเกม — ผู้ใช้ขอ 2026-12-08) · เล่นเกมอีกครั้ง = ผลเกมอย่างเดียว
          lesson={
            gamesAfterLearning
              ? {
                  stageLabel: props.stageLabel,
                  lessonTitle: props.title,
                  wordCount: cards.length,
                  elapsedSeconds: elapsed,
                  speak: lessonSectionsOf(steps).includes("SPEAK") ? summarizeSpeak(speakResults) : null,
                }
              : undefined
          }
        />
      </div>
    );
  }

  if (phase === "finished") {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col gap-4 p-4 md:p-8">
        <LessonFinish
          headingRef={headingRef}
          stageLabel={props.stageLabel}
          lessonTitle={props.title}
          wordCount={cards.length}
          elapsedSeconds={elapsed}
          speak={lessonSectionsOf(steps).includes("SPEAK") ? summarizeSpeak(speakResults) : null}
          saveStatus={saveStatus}
          nextLessonHref={props.nextLessonHref}
          gameCount={gamePlan.length}
          lessonDone={lessonDone}
          onPlayGames={() => startGames(true)}
          onRestart={start}
          homeHref={exitHref}
        />
      </div>
    );
  }

  if (phase === "intro" || !step || !card) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col gap-4 p-4 md:p-8">
        {exitLink}
        <section className="surface flex flex-col gap-4 p-6">
          <p className="flex flex-wrap items-center gap-2 text-base font-semibold text-muted-foreground">
            {props.stageLabel}
            {props.isReview && <span className="rounded-full bg-secondary px-2.5 py-0.5 text-sm text-secondary-foreground">{t("reviewBadge")}</span>}
          </p>
          <h1 ref={headingRef} tabIndex={-1} className="font-heading text-3xl font-bold rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            {props.title}
          </h1>
          <p className="text-lg">{props.situation}</p>
          <ul className="flex flex-wrap gap-2 text-base">
            <InfoChip icon={<ClockIcon aria-hidden />}>{t("minutes", { count: props.minutes })}</InfoChip>
            <InfoChip icon={<WholeWordIcon aria-hidden />}>{t("words", { count: cards.length })}</InfoChip>
            {[...lessonSectionsOf(steps), ...CARD_AND_GAME_SKILLS.filter((skill) => props.skills.includes(skill))].map((skill) => {
              const Icon = SKILL_ICON[skill];
              return (
                <InfoChip key={skill} icon={<Icon aria-hidden />}>
                  {t(`skills.${skill}`)}
                </InfoChip>
              );
            })}
          </ul>
          {lockState === "locked" ? (
            // บทยังล็อก: เรียนบทก่อนหน้า / stage ก่อนหน้าให้จบก่อน (13.3.2b)
            <div role="status" className="mt-2 flex flex-col gap-3 rounded-2xl bg-muted p-4">
              <p className="flex items-center gap-2 text-lg font-semibold">
                <LockIcon className="size-5" aria-hidden />
                {t("locked")}
              </p>
              <p className="text-base">{t("lockedHint")}</p>
              {props.mapHref && (
                <Link href={props.mapHref} className={cn(buttonVariants({ size: "lg", className: "w-full" }))}>
                  {t("lockedBack")}
                </Link>
              )}
            </div>
          ) : lockState === "checking" ? (
            // กำลังโหลดว่าจบบทไหนแล้ว — ยังไม่โชว์ปุ่มเริ่ม (ข้อเสนอแชททดสอบ 13.3.2b: เดิมเห็นปุ่ม disabled ~2 วิ)
            <p role="status" className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-muted p-4 text-base font-semibold">
              <Loader2Icon className="size-5 animate-spin motion-reduce:animate-none" aria-hidden />
              {t("checking")}
            </p>
          ) : steps.length > 0 ? (
            <div className="mt-2 flex flex-col gap-3">
              <Button size="lg" className="w-full" onClick={start}>
                <PlayIcon aria-hidden />
                {t("start")}
              </Button>
              {/* บทที่จบแล้ว: กลับมาเล่นเกมของบทได้ทุกเมื่อ (หลักการใช้งาน ข้อ 6) — ปุ่มรอง */}
              {lessonDone && gamePlan.length > 0 && (
                <Button size="lg" variant="outline" className="h-auto min-h-12 w-full py-2 whitespace-normal" onClick={() => startGames(false)}>
                  <Gamepad2Icon aria-hidden />
                  {t("playGamesAgain")}
                </Button>
              )}
            </div>
          ) : (
            <p role="status" className="text-base font-semibold">
              {t("notReady")}
            </p>
          )}
        </section>
      </div>
    );
  }

  const isLast = index === steps.length - 1;
  const isSpeak = step.section === "SPEAK";
  const isChoice = isSpeak && micUnavailable !== null;
  const sectionKey = isChoice ? "SPEAK_CHOICE" : step.section;
  const position = t("stepOf", positionInSection(steps, index));
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4 p-4 md:p-8">
      {/* ตัวอักษรขนาดใหญ่บนจอแคบ: ตัวจับเวลาขึ้นบรรทัดใหม่ได้ (ไม่ล้นแนวนอน) */}
      {/* 6.8.6: แถวบน = ปุ่มกากบาท + แถบความคืบหน้า (เขียว) + เวลา + ความดังเสียง */}
      <div className="@container flex items-center gap-2 sm:gap-3">
        {exitIcon}
        <div
          role="progressbar"
          aria-label={t("progressLabel")}
          aria-valuemin={0}
          aria-valuemax={steps.length}
          aria-valuenow={index + 1}
          aria-valuetext={t("progressText", { current: index + 1, total: steps.length })}
          className="h-3 min-w-0 flex-1 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-success transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${((index + 1) / steps.length) * 100}%` }}
          />
        </div>
        {/* ไม่บันทึกผล (หน้า dev) = ไม่นับเวลาเรียนเข้าบัญชีด้วย (แชททดสอบ 13.3.4a2) */}
        {/* แถวแคบกว่า 16rem (จอ 320 + ตัวใหญ่): ซ่อนเวลาจากตา (ยังนับอยู่) ให้แถบความคืบหน้ามีที่ — แชททดสอบ 6.10 */}
        {props.saveResults !== false && <StudyTimerBadge compact className="@max-[16rem]:sr-only" />}
        <VolumeButton />
      </div>

      <div className="flex flex-col gap-2">
        <h1 ref={headingRef} tabIndex={-1} className="flex flex-wrap items-baseline justify-between gap-x-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          <span className={cn("rounded-full px-3 py-1 font-heading text-base font-bold", isSpeak ? "bg-speak-soft text-speak-foreground" : "bg-primary-soft text-secondary-foreground")}>
            {t(`sections.${sectionKey}`)}
          </span>
          <span className="text-base font-normal text-muted-foreground">{position}</span>
        </h1>
        <p className="text-base text-muted-foreground">{t(`sectionHints.${sectionKey}`)}</p>
      </div>

      {isChoice ? (
        <SpeakChoice
          key={`choice-${card.id}`}
          card={card}
          lessonCards={cards}
          reason={micUnavailable}
          onDone={(correct) => recordSpeak(card.id, correct ? "choice-correct" : "choice-wrong")}
        />
      ) : (
        <VocabCard
          key={`${step.section}-${card.id}`}
          card={card}
          textMode={textMode}
          speak={isSpeak}
          onSpeakDone={({ outcome }) => {
            if (outcome === "passed" || outcome === "failed") recordSpeak(card.id, outcome);
            else if (outcome === "unavailable") {
              // ไมค์ใช้ไม่ได้ → ข้อนี้ (และข้อพูดที่เหลือ) เป็นโหมดกดเลือก · focus กลับหัวข้อ
              stopAllAudio();
              focusPending.current = true;
              setMicUnavailable("mic");
              setFocusTick((tick) => tick + 1);
            }
          }}
        />
      )}

      {/* ติดขอบล่างจอ: มือถือไม่ต้องเลื่อนลงหาปุ่ม "ต่อไป" ทุกคำ · ตัวอักษรใหญ่บนจอแคบ "ต่อไป" ขึ้นแถวใหม่เต็มความกว้าง (ไม่ล้น) */}
      <div
        ref={barRef}
        className={cn(
          "sticky bottom-0 z-10 -mx-4 flex flex-wrap gap-3 border-t bg-background/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:mx-0 md:mb-2 md:rounded-2xl md:border md:shadow-float",
          isSpeak && index === 0 && "hidden",
        )}
      >
        {index > 0 && (
          // ไอคอนลูกศรอย่างเดียว (ผู้ใช้เลือก 2026-12-04 — แถบล่างเหลือแถวเดียวแม้ตัวอักษรใหญ่) + กรอบสีหลักให้เห็นชัดว่าเป็นปุ่ม
          <Button
            size="icon-lg"
            variant="outline"
            className="shrink-0 border-2 border-primary text-primary hover:bg-primary/10 hover:text-primary"
            aria-label={t("back")}
            title={t("back")}
            onClick={() => goTo("steps", index - 1)}
          >
            <ArrowLeftIcon aria-hidden />
          </Button>
        )}
        {/* ข้อพูด: ไปต่อด้วยปุ่ม "ไปต่อ" ของข้อพูดเมื่อจบข้อ (ไม่ข้ามเอง — ข้ามได้ตามกติกา 3 ครั้ง) */}
        {!isSpeak && (
          <Button size="lg" className="flex-1 bg-foreground text-background shadow-none hover:bg-foreground/90" onClick={() => next()}>
            {isLast ? t("finish") : t("next")}
            {isLast ? <CheckIcon aria-hidden /> : <ArrowRightIcon aria-hidden />}
          </Button>
        )}
      </div>
    </div>
  );
}

function InfoChip({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 [&_svg]:size-5">
      {icon}
      {children}
    </li>
  );
}

/** นับวินาทีขึ้นระหว่างเรียน — หยุดนับตอนสลับไปแท็บอื่น/พับจอ */
function useElapsedSeconds(running: boolean) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") setSeconds((value) => value + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);
  return [seconds, setSeconds] as const;
}
