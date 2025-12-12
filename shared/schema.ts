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
  username: varchar("username").unique(),
  isPremium: integer("is_premium").default(0),
  stripeCustomerId: varchar("stripe_customer_id"),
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
export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  figureId: varchar("figure_id").notNull(), // references client/src/lib/data.ts figures
  timesEncountered: integer("times_encountered").notNull().default(0),
  timesCorrect: integer("times_correct").notNull().default(0),
  lastEncountered: timestamp("last_encountered").defaultNow(),
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
  lastEncountered: true,
});

export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type UserProgress = typeof userProgress.$inferSelect;

// Battles table - stores battle challenges between users
export const battles = pgTable("battles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  challengerId: varchar("challenger_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  opponentId: varchar("opponent_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  status: varchar("status").notNull().default("pending"), // "pending" | "active" | "completed" | "declined" | "expired"
  difficulty: varchar("difficulty").notNull(), // "Apprentice" | "Scholar" | "Master" | "All"
  questionCount: integer("question_count").notNull().default(10),
  challengerScore: integer("challenger_score"),
  opponentScore: integer("opponent_score"),
  challengerCompletedAt: timestamp("challenger_completed_at"),
  opponentCompletedAt: timestamp("opponent_completed_at"),
  winnerId: varchar("winner_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at"),
});

export const insertBattleSchema = createInsertSchema(battles).omit({
  id: true,
  createdAt: true,
  challengerScore: true,
  opponentScore: true,
  challengerCompletedAt: true,
  opponentCompletedAt: true,
  winnerId: true,
});

export type InsertBattle = z.infer<typeof insertBattleSchema>;
export type Battle = typeof battles.$inferSelect;

// Battle questions table - stores the questions for each battle so both players get the same ones
export const battleQuestions = pgTable("battle_questions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  battleId: varchar("battle_id").notNull().references(() => battles.id, { onDelete: "cascade" }),
  orderIndex: integer("order_index").notNull(),
  figureId: varchar("figure_id").notNull(),
  questionType: varchar("question_type").notNull(), // "definition" | "example" | "name"
  correctAnswer: varchar("correct_answer").notNull(),
  options: text("options").array().notNull(),
});

export type BattleQuestion = typeof battleQuestions.$inferSelect;
