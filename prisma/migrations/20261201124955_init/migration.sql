-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "UiLocale" AS ENUM ('th', 'en');

-- CreateEnum
CREATE TYPE "AudioSpeed" AS ENUM ('NORMAL', 'SLOW');

-- CreateEnum
CREATE TYPE "Skill" AS ENUM ('LISTEN', 'SPEAK', 'READ', 'WRITE');

-- CreateEnum
CREATE TYPE "XpSource" AS ENUM ('LESSON', 'GAME', 'DIALOGUE', 'REVIEW', 'PLACE_CONVERSATION', 'QUEST', 'QUEST_BONUS');

-- CreateEnum
CREATE TYPE "QuestType" AS ENUM ('LEARN_NEW_WORDS', 'GAME_SCORE', 'FINISH_DIALOGUE', 'PRONOUNCE_WORDS', 'REVIEW_MISTAKES', 'PLACE_CONVERSATION');

-- CreateEnum
CREATE TYPE "AnswerItemType" AS ENUM ('WORD', 'PRONUNCIATION', 'SENTENCE', 'DIALOGUE_LINE');

-- CreateEnum
CREATE TYPE "RelationshipLevel" AS ENUM ('STRANGER', 'ACQUAINTANCE', 'FRIEND', 'CLOSE_FRIEND');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "email" TEXT NOT NULL,
    "email_verified" TIMESTAMP(3),
    "image" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "accounts" (
    "user_id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "provider_account_id" TEXT NOT NULL,
    "refresh_token" TEXT,
    "access_token" TEXT,
    "expires_at" INTEGER,
    "token_type" TEXT,
    "scope" TEXT,
    "id_token" TEXT,
    "session_state" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "accounts_pkey" PRIMARY KEY ("provider","provider_account_id")
);

-- CreateTable
CREATE TABLE "sessions" (
    "session_token" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE "verification_tokens" (
    "identifier" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "verification_tokens_pkey" PRIMARY KEY ("identifier","token")
);

-- CreateTable
CREATE TABLE "settings" (
    "user_id" TEXT NOT NULL,
    "time_zone" TEXT NOT NULL DEFAULT 'Asia/Bangkok',
    "ui_locale" "UiLocale" NOT NULL DEFAULT 'th',
    "audio_speed" "AudioSpeed" NOT NULL DEFAULT 'NORMAL',
    "daily_goal_minutes" INTEGER NOT NULL DEFAULT 10,
    "onboarding_completed_at" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "settings_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "streaks" (
    "user_id" TEXT NOT NULL,
    "current_days" INTEGER NOT NULL DEFAULT 0,
    "longest_days" INTEGER NOT NULL DEFAULT 0,
    "last_active_date" DATE,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "streaks_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "progress" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "stage" INTEGER NOT NULL,
    "lesson_slug" TEXT NOT NULL,
    "skill" "Skill" NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "best_score" INTEGER,
    "completed_at" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "progress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "word_mastery" (
    "user_id" TEXT NOT NULL,
    "word_id" TEXT NOT NULL,
    "ease_factor" DOUBLE PRECISION NOT NULL DEFAULT 2.5,
    "interval_days" INTEGER NOT NULL DEFAULT 0,
    "repetitions" INTEGER NOT NULL DEFAULT 0,
    "due_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_seen_at" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "word_mastery_pkey" PRIMARY KEY ("user_id","word_id")
);

-- CreateTable
CREATE TABLE "game_scores" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "game_id" TEXT NOT NULL,
    "lesson_slug" TEXT,
    "place_slug" TEXT,
    "score" INTEGER NOT NULL,
    "max_score" INTEGER NOT NULL,
    "duration_seconds" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "game_scores_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "xp_events" (
    "id" BIGSERIAL NOT NULL,
    "user_id" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "source" "XpSource" NOT NULL,
    "source_ref" TEXT,
    "idempotency_key" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "xp_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "study_time" (
    "user_id" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "active_seconds" INTEGER NOT NULL DEFAULT 0,
    "notified_milestones" INTEGER[] DEFAULT ARRAY[]::INTEGER[],
    "last_sync_at" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "study_time_pkey" PRIMARY KEY ("user_id","date")
);

-- CreateTable
CREATE TABLE "daily_quests" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "slot" INTEGER NOT NULL,
    "type" "QuestType" NOT NULL,
    "target_ref" TEXT NOT NULL,
    "goal" INTEGER NOT NULL,
    "progress" INTEGER NOT NULL DEFAULT 0,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "completed_at" TIMESTAMP(3),
    "xp_awarded" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "daily_quests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "answer_logs" (
    "id" BIGSERIAL NOT NULL,
    "user_id" TEXT NOT NULL,
    "item_type" "AnswerItemType" NOT NULL,
    "item_id" TEXT NOT NULL,
    "correct" BOOLEAN NOT NULL,
    "stage" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "answer_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "review_items" (
    "user_id" TEXT NOT NULL,
    "item_type" "AnswerItemType" NOT NULL,
    "item_id" TEXT NOT NULL,
    "stage" INTEGER,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "wrong_count" INTEGER NOT NULL DEFAULT 0,
    "last_wrong_at" TIMESTAMP(3),
    "last_seen_at" TIMESTAMP(3),
    "correct_streak_days" INTEGER NOT NULL DEFAULT 0,
    "last_correct_date" DATE,
    "mastered_at" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "review_items_pkey" PRIMARY KEY ("user_id","item_type","item_id")
);

-- CreateTable
CREATE TABLE "resident_relationships" (
    "user_id" TEXT NOT NULL,
    "resident_id" TEXT NOT NULL,
    "level" "RelationshipLevel" NOT NULL DEFAULT 'STRANGER',
    "conversations_completed" INTEGER NOT NULL DEFAULT 0,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "resident_relationships_pkey" PRIMARY KEY ("user_id","resident_id")
);

-- CreateTable
CREATE TABLE "place_visits" (
    "user_id" TEXT NOT NULL,
    "place_id" TEXT NOT NULL,
    "first_visited_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "speak_unlocked_notified_at" TIMESTAMP(3),

    CONSTRAINT "place_visits_pkey" PRIMARY KEY ("user_id","place_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "accounts_user_id_idx" ON "accounts"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "sessions_session_token_key" ON "sessions"("session_token");

-- CreateIndex
CREATE INDEX "sessions_user_id_idx" ON "sessions"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "progress_user_id_stage_lesson_slug_skill_key" ON "progress"("user_id", "stage", "lesson_slug", "skill");

-- CreateIndex
CREATE INDEX "word_mastery_user_id_due_at_idx" ON "word_mastery"("user_id", "due_at");

-- CreateIndex
CREATE INDEX "game_scores_user_id_game_id_idx" ON "game_scores"("user_id", "game_id");

-- CreateIndex
CREATE INDEX "game_scores_user_id_created_at_idx" ON "game_scores"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "xp_events_user_id_created_at_idx" ON "xp_events"("user_id", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "xp_events_user_id_idempotency_key_key" ON "xp_events"("user_id", "idempotency_key");

-- CreateIndex
CREATE UNIQUE INDEX "daily_quests_user_id_date_type_key" ON "daily_quests"("user_id", "date", "type");

-- CreateIndex
CREATE UNIQUE INDEX "daily_quests_user_id_date_slot_key" ON "daily_quests"("user_id", "date", "slot");

-- CreateIndex
CREATE INDEX "answer_logs_user_id_item_type_item_id_idx" ON "answer_logs"("user_id", "item_type", "item_id");

-- CreateIndex
CREATE INDEX "answer_logs_user_id_created_at_idx" ON "answer_logs"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "answer_logs_created_at_idx" ON "answer_logs"("created_at");

-- CreateIndex
CREATE INDEX "review_items_user_id_mastered_at_last_wrong_at_idx" ON "review_items"("user_id", "mastered_at", "last_wrong_at");

-- AddForeignKey
ALTER TABLE "accounts" ADD CONSTRAINT "accounts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "settings" ADD CONSTRAINT "settings_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "streaks" ADD CONSTRAINT "streaks_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "progress" ADD CONSTRAINT "progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_mastery" ADD CONSTRAINT "word_mastery_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "game_scores" ADD CONSTRAINT "game_scores_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "xp_events" ADD CONSTRAINT "xp_events_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "study_time" ADD CONSTRAINT "study_time_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "daily_quests" ADD CONSTRAINT "daily_quests_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "answer_logs" ADD CONSTRAINT "answer_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "review_items" ADD CONSTRAINT "review_items_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resident_relationships" ADD CONSTRAINT "resident_relationships_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "place_visits" ADD CONSTRAINT "place_visits_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- ============================================================
-- เพิ่มเอง (ไม่ได้มาจาก schema.prisma) — ดู docs/progress.md ขั้น 2.1.2
-- ============================================================

-- RLS: เปิดทุกตาราง โดยไม่มี policy → Data API ของ Supabase (role anon/authenticated) อ่าน/เขียนไม่ได้เลย
-- เว็บต่อผ่าน Prisma ด้วย role postgres (เจ้าของตาราง) จึงไม่ติด RLS
ALTER TABLE "users" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "accounts" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "sessions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "verification_tokens" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "settings" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "streaks" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "progress" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "word_mastery" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "game_scores" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "xp_events" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "study_time" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "daily_quests" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "answer_logs" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "review_items" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "resident_relationships" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "place_visits" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_prisma_migrations" ENABLE ROW LEVEL SECURITY;

-- CHECK: ชั้นป้องกันที่สอง (zod + logic ฝั่ง server เป็นชั้นแรก)
ALTER TABLE "settings" ADD CONSTRAINT "settings_daily_goal_minutes_check" CHECK ("daily_goal_minutes" IN (5, 10, 15, 20));
ALTER TABLE "daily_quests" ADD CONSTRAINT "daily_quests_slot_check" CHECK ("slot" BETWEEN 0 AND 2);
ALTER TABLE "daily_quests" ADD CONSTRAINT "daily_quests_goal_check" CHECK ("goal" > 0);
ALTER TABLE "daily_quests" ADD CONSTRAINT "daily_quests_progress_check" CHECK ("progress" >= 0);
ALTER TABLE "progress" ADD CONSTRAINT "progress_stage_check" CHECK ("stage" BETWEEN 1 AND 8);
ALTER TABLE "review_items" ADD CONSTRAINT "review_items_stage_check" CHECK ("stage" IS NULL OR "stage" BETWEEN 1 AND 8);
ALTER TABLE "xp_events" ADD CONSTRAINT "xp_events_amount_check" CHECK ("amount" <> 0);
ALTER TABLE "game_scores" ADD CONSTRAINT "game_scores_score_check" CHECK ("score" >= 0 AND "score" <= "max_score");
ALTER TABLE "study_time" ADD CONSTRAINT "study_time_active_seconds_check" CHECK ("active_seconds" BETWEEN 0 AND 86400);
