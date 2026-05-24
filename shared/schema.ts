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
  emailReminders: integer("email_reminders").default(0),
  lastReminderSentAt: timestamp("last_reminder_sent_at"),
  // Trial fields
  trialStartedAt: timestamp("trial_started_at"),
  trialEndsAt: timestamp("trial_ends_at"),
  // Premium purchase tracking for refund eligibility
  premiumPurchasedAt: timestamp("premium_purchased_at"),
  premiumProductType: varchar("premium_product_type"), // "lifetime" or "subscription"
  // Subscription expiry — set from Stripe current_period_end; null for lifetime
  subscriptionCurrentPeriodEnd: timestamp("subscription_current_period_end"),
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

// Challenges table for async duels
export const challenges = pgTable("challenges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: varchar("code").unique().notNull(),
  creatorId: varchar("creator_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  opponentId: varchar("opponent_id").references(() => users.id, { onDelete: "set null" }),
  difficulty: varchar("difficulty").notNull(),
  questionCount: integer("question_count").notNull(),
  figureIds: text("figure_ids").notNull(), // JSON array of figure IDs for consistent questions
  creatorScore: integer("creator_score"),
  opponentScore: integer("opponent_score"),
  status: varchar("status").notNull().default("pending"), // pending, accepted, completed, expired
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at"),
  completedAt: timestamp("completed_at"),
});

export const insertChallengeSchema = createInsertSchema(challenges).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});

export type InsertChallenge = z.infer<typeof insertChallengeSchema>;
export type Challenge = typeof challenges.$inferSelect;

// Schema for creating a challenge
export const createChallengeSchema = z.object({
  difficulty: z.enum(["Apprentice", "Scholar", "Master", "All"]),
  questionCount: z.number().min(5).max(50),
});

export type CreateChallenge = z.infer<typeof createChallengeSchema>;

// Schema for submitting a challenge score
export const submitChallengeScoreSchema = z.object({
  score: z.number().min(0),
});

export type SubmitChallengeScore = z.infer<typeof submitChallengeScoreSchema>;

// Magic link tokens for passwordless auth
export const magicLinkTokens = pgTable("magic_link_tokens", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").notNull(),
  token: varchar("token").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
  usedAt: timestamp("used_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type MagicLinkToken = typeof magicLinkTokens.$inferSelect;
export type InsertMagicLinkToken = typeof magicLinkTokens.$inferInsert;

// Schema for requesting a magic link
export const requestMagicLinkSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export type RequestMagicLink = z.infer<typeof requestMagicLinkSchema>;

// Figure reports table - for user-submitted corrections
export const figureReports = pgTable("figure_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  figureId: varchar("figure_id").notNull(),
  figureName: varchar("figure_name").notNull(),
  reportType: varchar("report_type").notNull(), // "wrong_answer" | "unclear_definition" | "bad_example" | "other"
  comment: text("comment"),
  userEmail: varchar("user_email"),
  userId: varchar("user_id"),
  status: varchar("status").notNull().default("pending"), // pending, reviewed, fixed, dismissed
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFigureReportSchema = createInsertSchema(figureReports).omit({
  id: true,
  status: true,
  createdAt: true,
});

export type InsertFigureReport = z.infer<typeof insertFigureReportSchema>;
export type FigureReport = typeof figureReports.$inferSelect;

// Schema for submitting a figure report
export const submitFigureReportSchema = z.object({
  figureId: z.string(),
  figureName: z.string(),
  reportType: z.enum(["wrong_answer", "unclear_definition", "bad_example", "other"]),
  comment: z.string().optional(),
});

export type SubmitFigureReport = z.infer<typeof submitFigureReportSchema>;

// Figure report insights - aggregated analysis of reports for content review
export const figureReportInsights = pgTable("figure_report_insights", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  figureId: varchar("figure_id").notNull().unique(),
  figureName: varchar("figure_name").notNull(),
  totalReports: integer("total_reports").notNull().default(0),
  wrongAnswerCount: integer("wrong_answer_count").notNull().default(0),
  unclearDefinitionCount: integer("unclear_definition_count").notNull().default(0),
  badExampleCount: integer("bad_example_count").notNull().default(0),
  otherCount: integer("other_count").notNull().default(0),
  sampleComments: text("sample_comments"), // JSON array of up to 3 recent comments
  status: varchar("status").notNull().default("pending_review"), // pending_review, under_review, resolved
  firstReportAt: timestamp("first_report_at"),
  lastReportAt: timestamp("last_report_at"),
  lastNotifiedAt: timestamp("last_notified_at"),
  resolvedAt: timestamp("resolved_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type FigureReportInsight = typeof figureReportInsights.$inferSelect;
export type InsertFigureReportInsight = typeof figureReportInsights.$inferInsert;

// User-suggested quotes/examples for figures
export const figureExampleSuggestions = pgTable("figure_example_suggestions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  figureId: varchar("figure_id").notNull(),
  figureName: varchar("figure_name").notNull(),
  quoteText: text("quote_text").notNull(),
  quoteSource: varchar("quote_source").notNull(),
  submitterId: varchar("submitter_id").references(() => users.id, { onDelete: "set null" }),
  submitterEmail: varchar("submitter_email"),
  status: varchar("status").notNull().default("pending"), // pending, approved, rejected
  moderatorNotes: text("moderator_notes"),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFigureExampleSuggestionSchema = createInsertSchema(figureExampleSuggestions).omit({
  id: true,
  status: true,
  moderatorNotes: true,
  reviewedAt: true,
  createdAt: true,
});

export type InsertFigureExampleSuggestion = z.infer<typeof insertFigureExampleSuggestionSchema>;
export type FigureExampleSuggestion = typeof figureExampleSuggestions.$inferSelect;

// Schema for submitting a quote suggestion
export const submitQuoteSuggestionSchema = z.object({
  figureId: z.string(),
  figureName: z.string(),
  quoteText: z.string().min(10, "Quote must be at least 10 characters").max(500, "Quote must be under 500 characters"),
  quoteSource: z.string().min(3, "Please provide a source").max(200, "Source must be under 200 characters"),
});

export type SubmitQuoteSuggestion = z.infer<typeof submitQuoteSuggestionSchema>;

// Approved examples stored in database (supplements static data)
export const figureExamples = pgTable("figure_examples", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  figureId: varchar("figure_id").notNull(),
  quoteText: text("quote_text").notNull(),
  quoteSource: varchar("quote_source").notNull(),
  contributorId: varchar("contributor_id"),
  isCanonical: integer("is_canonical").default(0), // 1 = original/seeded, 0 = user-contributed
  createdAt: timestamp("created_at").defaultNow(),
});

export type FigureExample = typeof figureExamples.$inferSelect;
export type InsertFigureExample = typeof figureExamples.$inferInsert;

// Target number of examples per figure
export const TARGET_EXAMPLES_PER_FIGURE = 30;

// Cancellation feedback from subscribers
export const cancellationFeedback = pgTable("cancellation_feedback", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  reason: varchar("reason"),
  feedback: text("feedback"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type CancellationFeedback = typeof cancellationFeedback.$inferSelect;

// Refund requests for money-back guarantee
export const refundRequests = pgTable("refund_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  reason: text("reason"),
  status: varchar("status").notNull().default("pending"), // "pending", "approved", "rejected"
  stripeRefundId: varchar("stripe_refund_id"),
  processedAt: timestamp("processed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type RefundRequest = typeof refundRequests.$inferSelect;
export type InsertRefundRequest = typeof refundRequests.$inferInsert;

// Badge definitions
export const badges = pgTable("badges", {
  id: varchar("id").primaryKey(), // e.g., "first_quiz", "streak_7", "master_50"
  name: varchar("name").notNull(),
  description: varchar("description").notNull(),
  icon: varchar("icon").notNull(), // lucide icon name
  color: varchar("color").notNull(), // tailwind color class
  category: varchar("category").notNull(), // "streak", "progress", "achievement", "challenge"
  requirement: integer("requirement"), // numeric threshold if applicable
  sortOrder: integer("sort_order").default(0),
});

export type Badge = typeof badges.$inferSelect;
export type InsertBadge = typeof badges.$inferInsert;

// User badges - tracks which badges each user has earned
export const userBadges = pgTable("user_badges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  badgeId: varchar("badge_id").notNull().references(() => badges.id, { onDelete: "cascade" }),
  earnedAt: timestamp("earned_at").defaultNow(),
});

export type UserBadge = typeof userBadges.$inferSelect;
export type InsertUserBadge = typeof userBadges.$inferInsert;

// User daily activity - tracks streaks (isolated table for safety)
export const userDailyActivity = pgTable("user_daily_activity", {
  userId: varchar("user_id").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  lastActivityDate: varchar("last_activity_date").notNull(), // YYYY-MM-DD format in UTC
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UserDailyActivity = typeof userDailyActivity.$inferSelect;
export type InsertUserDailyActivity = typeof userDailyActivity.$inferInsert;

// Consumed Stripe checkout session IDs - prevents replay attacks on /api/verify-payment
export const usedStripeSessionIds = pgTable("used_stripe_session_ids", {
  sessionId: varchar("session_id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  usedAt: timestamp("used_at").defaultNow(),
});

// Server-created pending checkout records - binds a Stripe session to the user who initiated it.
// Verify-payment rejects any session ID not present here for this user, preventing replay of
// historical paid sessions from other browsers, refunded purchases, etc.
export const pendingCheckoutSessions = pgTable("pending_checkout_sessions", {
  stripeSessionId: varchar("stripe_session_id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow(),
});
