import { sql } from 'drizzle-orm';
import {
  index,
  integer,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  isPremium: integer("is_premium").default(0),
  stripeCustomerId: varchar("stripe_customer_id"),
  emailReminders: integer("email_reminders").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Quiz results table - stores individual quiz sessions
export const quizResults = pgTable("quiz_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  gameMode: varchar("game_mode").notNull(), // "solo" | "battle"
  difficulty: varchar("difficulty").notNull(), // "Apprentice" | "Scholar" | "Master" | "All"
  questionCount: integer("question_count").notNull(),
  score: integer("score").notNull(),
  opponentScore: integer("opponent_score"), // null for solo mode
  opponentName: varchar("opponent_name"), // null for solo mode
  completedAt: timestamp("completed_at").defaultNow(),
});

export const insertQuizResultSchema = createInsertSchema(quizResults).omit({
  id: true,
  completedAt: true,
});

export type InsertQuizResult = z.infer<typeof insertQuizResultSchema>;
export type QuizResult = typeof quizResults.$inferSelect;

// User progress table - tracks which figures a user has encountered and mastered
// Includes SM-2 spaced repetition algorithm fields
export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  figureId: varchar("figure_id").notNull(), // references client/src/lib/data.ts figures
  timesEncountered: integer("times_encountered").notNull().default(0),
  timesCorrect: integer("times_correct").notNull().default(0),
  lastEncountered: timestamp("last_encountered").defaultNow(),
  // SM-2 spaced repetition fields
  easeFactor: integer("ease_factor").notNull().default(250), // stored as 250 = 2.5 (multiply by 100)
  interval: integer("interval_days").notNull().default(1), // days until next review
  nextReviewDate: timestamp("next_review_date").defaultNow(), // when to review
  repetitions: integer("repetitions").notNull().default(0), // consecutive correct answers
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
  lastEncountered: true,
  nextReviewDate: true,
});

export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type UserProgress = typeof userProgress.$inferSelect;

// Schema for recording a flashcard review
export const flashcardReviewSchema = z.object({
  figureId: z.string(),
  quality: z.number().min(0).max(5), // 0-5 rating: 0-2 wrong, 3-5 correct with increasing ease
});

export type FlashcardReview = z.infer<typeof flashcardReviewSchema>;
