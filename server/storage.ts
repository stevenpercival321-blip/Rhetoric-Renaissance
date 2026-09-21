import {
  users,
  quizResults,
  userProgress,
  challenges,
  figureReports,
  figureReportInsights,
  figureExampleSuggestions,
  figureExamples,
  cancellationFeedback,
  badges,
  userBadges,
  userDailyActivity,
  refundRequests,
  type User,
  type UpsertUser,
  type QuizResult,
  type InsertQuizResult,
  type UserProgress,
  type InsertUserProgress,
  type FlashcardReview,
  type Challenge,
  type InsertChallenge,
  type FigureReport,
  type InsertFigureReport,
  type FigureReportInsight,
  type FigureExampleSuggestion,
  type InsertFigureExampleSuggestion,
  type FigureExample,
  type InsertFigureExample,
  type Badge,
  type InsertBadge,
  type UserBadge,
  type UserDailyActivity,
  type RefundRequest,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, lte, or, gte, count, sum, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStripeCustomerId(userId: string, stripeCustomerId: string): Promise<void>;
  upgradeToPremium(userId: string): Promise<void>;
  updateEmailReminders(userId: string, enabled: boolean): Promise<void>;
  getUsersWithDueReminders(): Promise<Array<{ userId: string; email: string; firstName: string | null; dueCount: number; figureIds: string[] }>>;
  
  // Quiz results operations
  createQuizResult(result: InsertQuizResult): Promise<QuizResult>;
  getUserQuizResults(userId: string, limit?: number): Promise<QuizResult[]>;
  getTodayQuestionCount(userId: string): Promise<number>;
  
  // User progress operations
  updateUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getFigureProgress(userId: string, figureId: string): Promise<UserProgress | undefined>;
  
  // Spaced repetition operations
  getDueFlashcards(userId: string, limit?: number): Promise<UserProgress[]>;
  recordFlashcardReview(userId: string, review: FlashcardReview): Promise<UserProgress>;
  
  // Username operations
  updateUsername(userId: string, username: string): Promise<User>;
  getUserByUsername(username: string): Promise<User | undefined>;
  
  // Challenge operations
  createChallenge(challenge: InsertChallenge): Promise<Challenge>;
  getChallengeByCode(code: string): Promise<Challenge | undefined>;
  getUserChallenges(userId: string): Promise<Challenge[]>;
  acceptChallenge(code: string, opponentId: string): Promise<Challenge>;
  submitCreatorScore(code: string, score: number): Promise<Challenge>;
  submitOpponentScore(code: string, score: number): Promise<Challenge>;
  
  // Figure report operations
  createFigureReport(report: InsertFigureReport): Promise<FigureReport>;
  getFigureReports(): Promise<FigureReport[]>;
  getReportsByFigureId(figureId: string): Promise<FigureReport[]>;
  
  // Figure report insights operations
  upsertFigureReportInsight(insight: Partial<FigureReportInsight> & { figureId: string; figureName: string }): Promise<FigureReportInsight>;
  getFigureReportInsights(status?: string): Promise<FigureReportInsight[]>;
  updateInsightStatus(figureId: string, status: string): Promise<FigureReportInsight | undefined>;
  updateInsightNotifiedAt(figureId: string): Promise<void>;
  
  // Quote suggestion operations
  createQuoteSuggestion(suggestion: InsertFigureExampleSuggestion): Promise<FigureExampleSuggestion>;
  getQuoteSuggestions(status?: string): Promise<FigureExampleSuggestion[]>;
  getQuoteSuggestionById(id: string): Promise<FigureExampleSuggestion | undefined>;
  updateSuggestionStatus(id: string, status: string, moderatorNotes?: string): Promise<FigureExampleSuggestion | undefined>;
  getUserDailySuggestionCount(userId: string): Promise<number>;
  
  // Approved examples operations
  createApprovedExample(example: InsertFigureExample): Promise<FigureExample>;
  getApprovedExamplesByFigure(figureId: string): Promise<FigureExample[]>;
  getApprovedExampleCount(figureId: string): Promise<number>;
  
  // Cancellation feedback
  saveCancellationFeedback(userId: string, reason: string | null, feedback: string | null): Promise<void>;
  
  // Badge operations
  getAllBadges(): Promise<Badge[]>;
  seedBadges(): Promise<void>;
  getUserBadges(userId: string): Promise<(UserBadge & { badge: Badge })[]>;
  awardBadge(userId: string, badgeId: string): Promise<UserBadge | null>;
  hasUserBadge(userId: string, badgeId: string): Promise<boolean>;
  
  // Streak operations
  recordUserActivity(userId: string): Promise<UserDailyActivity>;
  getUserStreak(userId: string): Promise<UserDailyActivity | null>;
  
  // Trial operations
  startTrial(userId: string): Promise<User>;
  hasActiveTrial(userId: string): Promise<boolean>;
  
  // Refund operations
  createRefundRequest(userId: string, reason: string | null): Promise<RefundRequest>;
  getUserRefundRequests(userId: string): Promise<RefundRequest[]>;
  getPendingRefundRequests(): Promise<RefundRequest[]>;
  updateRefundRequestStatus(id: string, status: string, stripeRefundId?: string): Promise<RefundRequest | undefined>;
  isEligibleForRefund(userId: string): Promise<{ eligible: boolean; reason?: string; daysRemaining?: number }>;
  recordPremiumPurchase(userId: string, productType: string, subscriptionPeriodEnd?: Date): Promise<void>;
  setPremiumEntitlement(userId: string, productType: string, subscriptionPeriodEnd?: Date): Promise<void>;
  revokePremium(userId: string): Promise<void>;
  updateSubscriptionPeriodEnd(userId: string, periodEnd: Date | null): Promise<void>;
  getUserByStripeCustomerId(customerId: string): Promise<User | undefined>;
  isStripeSessionUsed(sessionId: string): Promise<boolean>;
  markStripeSessionUsed(sessionId: string, userId: string): Promise<void>;
  createPendingCheckoutSession(stripeSessionId: string, userId: string): Promise<void>;
  hasPendingCheckoutSession(stripeSessionId: string, userId: string): Promise<boolean>;
  consumePendingCheckoutSession(stripeSessionId: string, userId: string): Promise<boolean>;
  ensureStripeEntitlementEventTable(): Promise<void>;
  applyStripeEntitlementEvent(
    userId: string,
    customerId: string,
    eventId: string,
    eventCreated: number,
    priority: number,
    productType: string | null,
    subscriptionPeriodEnd?: Date,
    purchasedAt?: Date,
  ): Promise<boolean>;
  finalizePremiumPurchase(
    stripeSessionId: string,
    userId: string,
    customerId: string,
    productType: string,
    purchasedAt: Date,
    subscriptionPeriodEnd?: Date,
  ): Promise<{ finalized: boolean; entitlementApplied: boolean }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserStripeCustomerId(userId: string, stripeCustomerId: string): Promise<void> {
    await db
      .update(users)
      .set({ stripeCustomerId, updatedAt: new Date() })
      .where(eq(users.id, userId));
  }

  async upgradeToPremium(userId: string): Promise<void> {
    await db
      .update(users)
      .set({ isPremium: 1, updatedAt: new Date() })
      .where(eq(users.id, userId));
  }

  async updateEmailReminders(userId: string, enabled: boolean): Promise<void> {
    await db
      .update(users)
      .set({ emailReminders: enabled ? 1 : 0, updatedAt: new Date() })
      .where(eq(users.id, userId));
  }

  async getUsersWithDueReminders(): Promise<Array<{ userId: string; email: string; firstName: string | null; dueCount: number; figureIds: string[] }>> {
    const now = new Date();
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    
    const usersWithReminders = await db
      .select()
      .from(users)
      .where(eq(users.emailReminders, 1));
    
    const results: Array<{ userId: string; email: string; firstName: string | null; dueCount: number; figureIds: string[] }> = [];
    
    for (const user of usersWithReminders) {
      if (!user.email) continue;
      
      // Skip if reminder was sent in last 24 hours
      if (user.lastReminderSentAt && user.lastReminderSentAt > twentyFourHoursAgo) {
        continue;
      }
      
      const dueCards = await db
        .select()
        .from(userProgress)
        .where(and(
          eq(userProgress.userId, user.id),
          lte(userProgress.nextReviewDate, now)
        ));
      
      if (dueCards.length > 0) {
        results.push({
          userId: user.id,
          email: user.email,
          firstName: user.firstName,
          dueCount: dueCards.length,
          figureIds: dueCards.map(c => c.figureId),
        });
      }
    }
    
    return results;
  }

  async markReminderSent(userId: string): Promise<void> {
    await db
      .update(users)
      .set({ lastReminderSentAt: new Date() })
      .where(eq(users.id, userId));
  }

  // Quiz results operations
  async createQuizResult(result: InsertQuizResult): Promise<QuizResult> {
    const [quizResult] = await db
      .insert(quizResults)
      .values(result)
      .returning();
    return quizResult;
  }

  async getUserQuizResults(userId: string, limit: number = 50): Promise<QuizResult[]> {
    return await db
      .select()
      .from(quizResults)
      .where(eq(quizResults.userId, userId))
      .orderBy(desc(quizResults.completedAt))
      .limit(limit);
  }

  async getTodayQuestionCount(userId: string): Promise<number> {
    const todayStart = new Date();
    todayStart.setUTCHours(0, 0, 0, 0);
    
    const result = await db
      .select({ total: sum(quizResults.questionCount) })
      .from(quizResults)
      .where(
        and(
          eq(quizResults.userId, userId),
          gte(quizResults.completedAt, todayStart)
        )
      );
    
    return Number(result[0]?.total) || 0;
  }

  // User progress operations
  async updateUserProgress(progressData: InsertUserProgress): Promise<UserProgress> {
    const existing = await this.getFigureProgress(progressData.userId, progressData.figureId);
    
    if (existing) {
      // Update existing progress
      const [updated] = await db
        .update(userProgress)
        .set({
          timesEncountered: existing.timesEncountered + 1,
          timesCorrect: existing.timesCorrect + ((progressData.timesCorrect ?? 0) > 0 ? 1 : 0),
          lastEncountered: new Date(),
        })
        .where(eq(userProgress.id, existing.id))
        .returning();
      return updated;
    } else {
      // Create new progress entry
      const [newProgress] = await db
        .insert(userProgress)
        .values({
          ...progressData,
          timesEncountered: 1,
        })
        .returning();
      return newProgress;
    }
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return await db
      .select()
      .from(userProgress)
      .where(eq(userProgress.userId, userId));
  }

  async getFigureProgress(userId: string, figureId: string): Promise<UserProgress | undefined> {
    const [progress] = await db
      .select()
      .from(userProgress)
      .where(and(
        eq(userProgress.userId, userId),
        eq(userProgress.figureId, figureId)
      ));
    return progress;
  }

  // Spaced repetition operations
  async getDueFlashcards(userId: string, limit: number = 20): Promise<UserProgress[]> {
    const now = new Date();
    return await db
      .select()
      .from(userProgress)
      .where(and(
        eq(userProgress.userId, userId),
        lte(userProgress.nextReviewDate, now)
      ))
      .orderBy(userProgress.nextReviewDate)
      .limit(limit);
  }

  async recordFlashcardReview(userId: string, review: FlashcardReview): Promise<UserProgress> {
    const existing = await this.getFigureProgress(userId, review.figureId);
    
    // SM-2 algorithm implementation
    const { quality } = review;
    let easeFactor = existing?.easeFactor ?? 250;
    let interval = existing?.interval ?? 1;
    let repetitions = existing?.repetitions ?? 0;
    
    // Update ease factor for all reviews: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    const efDelta = Math.round((0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)) * 100);
    easeFactor = Math.max(130, easeFactor + efDelta);
    
    if (quality < 3) {
      // Failed review - reset repetitions and interval
      repetitions = 0;
      interval = 1;
    } else {
      // Successful review
      repetitions += 1;
      
      if (repetitions === 1) {
        interval = 1;
      } else if (repetitions === 2) {
        interval = 6;
      } else {
        interval = Math.round(interval * (easeFactor / 100));
      }
    }
    
    const nextReviewDate = new Date();
    nextReviewDate.setDate(nextReviewDate.getDate() + interval);
    
    if (existing) {
      const [updated] = await db
        .update(userProgress)
        .set({
          timesEncountered: existing.timesEncountered + 1,
          timesCorrect: existing.timesCorrect + (quality >= 3 ? 1 : 0),
          lastEncountered: new Date(),
          easeFactor,
          interval,
          nextReviewDate,
          repetitions,
        })
        .where(eq(userProgress.id, existing.id))
        .returning();
      return updated;
    } else {
      // Set nextReviewDate explicitly for new cards
      const [newProgress] = await db
        .insert(userProgress)
        .values({
          userId,
          figureId: review.figureId,
          timesEncountered: 1,
          timesCorrect: quality >= 3 ? 1 : 0,
          easeFactor,
          interval,
          repetitions,
        })
        .returning();
      
      // Update the nextReviewDate after insert
      const [updatedProgress] = await db
        .update(userProgress)
        .set({ nextReviewDate, lastEncountered: new Date() })
        .where(eq(userProgress.id, newProgress.id))
        .returning();
      
      return updatedProgress;
    }
  }

  // Username operations
  async updateUsername(userId: string, username: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ username, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.username, username));
    return user;
  }

  // Challenge operations
  async createChallenge(challenge: InsertChallenge): Promise<Challenge> {
    const [newChallenge] = await db
      .insert(challenges)
      .values(challenge)
      .returning();
    return newChallenge;
  }

  async getChallengeByCode(code: string): Promise<Challenge | undefined> {
    const [challenge] = await db
      .select()
      .from(challenges)
      .where(eq(challenges.code, code));
    return challenge;
  }

  async getUserChallenges(userId: string): Promise<Challenge[]> {
    return await db
      .select()
      .from(challenges)
      .where(or(
        eq(challenges.creatorId, userId),
        eq(challenges.opponentId, userId)
      ))
      .orderBy(desc(challenges.createdAt));
  }

  async acceptChallenge(code: string, opponentId: string): Promise<Challenge> {
    const [challenge] = await db
      .update(challenges)
      .set({ opponentId, status: "accepted" })
      .where(eq(challenges.code, code))
      .returning();
    return challenge;
  }

  async submitCreatorScore(code: string, score: number): Promise<Challenge> {
    const challenge = await this.getChallengeByCode(code);
    const newStatus = challenge?.opponentScore !== null ? "completed" : challenge?.status;
    const completedAt = challenge?.opponentScore !== null ? new Date() : null;
    
    const [updated] = await db
      .update(challenges)
      .set({ creatorScore: score, status: newStatus, completedAt })
      .where(eq(challenges.code, code))
      .returning();
    return updated;
  }

  async submitOpponentScore(code: string, score: number): Promise<Challenge> {
    const challenge = await this.getChallengeByCode(code);
    const newStatus = challenge?.creatorScore !== null ? "completed" : challenge?.status;
    const completedAt = challenge?.creatorScore !== null ? new Date() : null;
    
    const [updated] = await db
      .update(challenges)
      .set({ opponentScore: score, status: newStatus, completedAt })
      .where(eq(challenges.code, code))
      .returning();
    return updated;
  }

  // Figure report operations
  async createFigureReport(report: InsertFigureReport): Promise<FigureReport> {
    const [created] = await db
      .insert(figureReports)
      .values(report)
      .returning();
    return created;
  }

  async getFigureReports(): Promise<FigureReport[]> {
    return db
      .select()
      .from(figureReports)
      .orderBy(desc(figureReports.createdAt));
  }

  async getReportsByFigureId(figureId: string): Promise<FigureReport[]> {
    return db
      .select()
      .from(figureReports)
      .where(eq(figureReports.figureId, figureId))
      .orderBy(desc(figureReports.createdAt));
  }

  // Figure report insights operations
  async upsertFigureReportInsight(insight: Partial<FigureReportInsight> & { figureId: string; figureName: string }): Promise<FigureReportInsight> {
    const [result] = await db
      .insert(figureReportInsights)
      .values({
        ...insight,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: figureReportInsights.figureId,
        set: {
          ...insight,
          updatedAt: new Date(),
        },
      })
      .returning();
    return result;
  }

  async getFigureReportInsights(status?: string): Promise<FigureReportInsight[]> {
    if (status) {
      return db
        .select()
        .from(figureReportInsights)
        .where(eq(figureReportInsights.status, status))
        .orderBy(desc(figureReportInsights.totalReports));
    }
    return db
      .select()
      .from(figureReportInsights)
      .orderBy(desc(figureReportInsights.totalReports));
  }

  async updateInsightStatus(figureId: string, status: string): Promise<FigureReportInsight | undefined> {
    const [updated] = await db
      .update(figureReportInsights)
      .set({ 
        status, 
        updatedAt: new Date(),
        resolvedAt: status === "resolved" ? new Date() : null,
      })
      .where(eq(figureReportInsights.figureId, figureId))
      .returning();
    return updated;
  }

  async updateInsightNotifiedAt(figureId: string): Promise<void> {
    await db
      .update(figureReportInsights)
      .set({ lastNotifiedAt: new Date(), updatedAt: new Date() })
      .where(eq(figureReportInsights.figureId, figureId));
  }

  // Quote suggestion operations
  async createQuoteSuggestion(suggestion: InsertFigureExampleSuggestion): Promise<FigureExampleSuggestion> {
    const [created] = await db
      .insert(figureExampleSuggestions)
      .values(suggestion)
      .returning();
    return created;
  }

  async getQuoteSuggestions(status?: string): Promise<FigureExampleSuggestion[]> {
    if (status) {
      return db
        .select()
        .from(figureExampleSuggestions)
        .where(eq(figureExampleSuggestions.status, status))
        .orderBy(desc(figureExampleSuggestions.createdAt));
    }
    return db
      .select()
      .from(figureExampleSuggestions)
      .orderBy(desc(figureExampleSuggestions.createdAt));
  }

  async getQuoteSuggestionById(id: string): Promise<FigureExampleSuggestion | undefined> {
    const [suggestion] = await db
      .select()
      .from(figureExampleSuggestions)
      .where(eq(figureExampleSuggestions.id, id));
    return suggestion;
  }

  async updateSuggestionStatus(id: string, status: string, moderatorNotes?: string): Promise<FigureExampleSuggestion | undefined> {
    const [updated] = await db
      .update(figureExampleSuggestions)
      .set({ 
        status, 
        moderatorNotes: moderatorNotes || null,
        reviewedAt: new Date(),
      })
      .where(eq(figureExampleSuggestions.id, id))
      .returning();
    return updated;
  }

  async getUserDailySuggestionCount(userId: string): Promise<number> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const suggestions = await db
      .select()
      .from(figureExampleSuggestions)
      .where(and(
        eq(figureExampleSuggestions.submitterId, userId),
        lte(figureExampleSuggestions.createdAt, new Date())
      ));
    
    return suggestions.filter(s => s.createdAt && s.createdAt >= today).length;
  }

  // Approved examples operations
  async createApprovedExample(example: InsertFigureExample): Promise<FigureExample> {
    const [created] = await db
      .insert(figureExamples)
      .values(example)
      .returning();
    return created;
  }

  async getApprovedExamplesByFigure(figureId: string): Promise<FigureExample[]> {
    return db
      .select()
      .from(figureExamples)
      .where(eq(figureExamples.figureId, figureId))
      .orderBy(desc(figureExamples.createdAt));
  }

  async getApprovedExampleCount(figureId: string): Promise<number> {
    const examples = await db
      .select()
      .from(figureExamples)
      .where(eq(figureExamples.figureId, figureId));
    return examples.length;
  }

  // Leaderboard operations
  async getLeaderboard(limit: number = 10): Promise<Array<{ rank: number; username: string; score: number; userId: string }>> {
    // Placeholder scholars to fill leaderboard when few real users exist
    const placeholderScholars = [
      { username: "EmmaH_2024", score: 2450, userId: "placeholder_1" },
      { username: "JamesLit", score: 2180, userId: "placeholder_2" },
      { username: "sophiebell", score: 1920, userId: "placeholder_3" },
      { username: "OliverW", score: 1755, userId: "placeholder_4" },
      { username: "charlottereads", score: 1640, userId: "placeholder_5" },
      { username: "Harry.T", score: 1480, userId: "placeholder_6" },
      { username: "GCSE_HELP!!!", score: 1350, userId: "placeholder_7" },
      { username: "ThomasK", score: 1220, userId: "placeholder_8" },
    ];

    // Get all quiz results with user info
    const results = await db
      .select({
        userId: quizResults.userId,
        score: quizResults.score,
        difficulty: quizResults.difficulty,
        username: users.username,
      })
      .from(quizResults)
      .innerJoin(users, eq(quizResults.userId, users.id));

    // Calculate points per user with difficulty multipliers
    const userScores: Record<string, { username: string; points: number }> = {};
    
    for (const result of results) {
      const multiplier = 
        result.difficulty === "Master" ? 2 :
        result.difficulty === "Scholar" ? 1.5 : 1;
      
      const points = Math.round(result.score * 10 * multiplier);
      
      if (!userScores[result.userId]) {
        userScores[result.userId] = { 
          username: result.username || `Scholar #${result.userId.slice(-4)}`, 
          points: 0 
        };
      }
      userScores[result.userId].points += points;
    }

    // Combine real users with placeholders
    const allEntries = [
      ...Object.entries(userScores).map(([userId, data]) => ({ 
        userId, 
        username: data.username, 
        points: data.points,
        isPlaceholder: false 
      })),
      ...placeholderScholars.map(p => ({ 
        userId: p.userId, 
        username: p.username, 
        points: p.score,
        isPlaceholder: true 
      })),
    ];

    // Sort and rank, keeping real users above placeholders with same score
    const sorted = allEntries
      .sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        return a.isPlaceholder ? 1 : -1; // Real users rank higher
      })
      .slice(0, limit)
      .map((entry, index) => ({
        rank: index + 1,
        username: entry.username,
        score: entry.points,
        userId: entry.userId,
      }));

    return sorted;
  }

  async getUserRank(userId: string): Promise<{ rank: number; score: number } | null> {
    const leaderboard = await this.getLeaderboard(1000); // Get more to find user
    const userEntry = leaderboard.find(e => e.userId === userId);
    if (!userEntry) return null;
    return { rank: userEntry.rank, score: userEntry.score };
  }

  // Cancellation feedback
  async saveCancellationFeedback(userId: string, reason: string | null, feedback: string | null): Promise<void> {
    await db.insert(cancellationFeedback).values({
      userId,
      reason,
      feedback,
    });
  }

  // Badge operations
  async getAllBadges(): Promise<Badge[]> {
    return await db.select().from(badges).orderBy(badges.sortOrder);
  }

  async seedBadges(): Promise<void> {
    const badgeDefinitions: InsertBadge[] = [
      // Progress badges
      { id: "first_quiz", name: "First Steps", description: "Complete your first quiz", icon: "BookOpen", color: "bg-green-500", category: "progress", requirement: 1, sortOrder: 1 },
      { id: "master_10", name: "Apprentice", description: "Master 10 figures", icon: "GraduationCap", color: "bg-blue-500", category: "progress", requirement: 10, sortOrder: 2 },
      { id: "master_50", name: "Scholar", description: "Master 50 figures", icon: "Brain", color: "bg-purple-500", category: "progress", requirement: 50, sortOrder: 3 },
      { id: "master_100", name: "Rhetorician", description: "Master 100 figures", icon: "Award", color: "bg-indigo-500", category: "progress", requirement: 100, sortOrder: 4 },
      { id: "master_all", name: "Master Rhetorician", description: "Master all 190+ figures", icon: "Crown", color: "bg-gradient-to-r from-purple-500 to-pink-500", category: "progress", requirement: 190, sortOrder: 5 },
      
      // Achievement badges
      { id: "perfect_score", name: "Perfect Score", description: "Score 100% on any quiz", icon: "Star", color: "bg-yellow-500", category: "achievement", sortOrder: 10 },
      { id: "quiz_10", name: "Quiz Enthusiast", description: "Complete 10 quizzes", icon: "Trophy", color: "bg-amber-500", category: "achievement", requirement: 10, sortOrder: 11 },
      { id: "quiz_50", name: "Quiz Master", description: "Complete 50 quizzes", icon: "Medal", color: "bg-rose-500", category: "achievement", requirement: 50, sortOrder: 12 },
      { id: "quiz_100", name: "Century Club", description: "Complete 100 quizzes", icon: "Medal", color: "bg-rose-600", category: "achievement", requirement: 100, sortOrder: 13 },
      
      // Streak badges
      { id: "streak_3", name: "Bronze Flame", description: "3 day streak", icon: "Flame", color: "bg-orange-400", category: "streak", requirement: 3, sortOrder: 20 },
      { id: "streak_7", name: "Silver Flame", description: "7 day streak", icon: "Flame", color: "bg-gray-400", category: "streak", requirement: 7, sortOrder: 21 },
      { id: "streak_14", name: "Gold Flame", description: "14 day streak", icon: "Flame", color: "bg-yellow-500", category: "streak", requirement: 14, sortOrder: 22 },
      { id: "streak_30", name: "Platinum Flame", description: "30 day streak", icon: "Flame", color: "bg-cyan-400", category: "streak", requirement: 30, sortOrder: 23 },
      
      // Challenge badges
      { id: "first_challenge", name: "Challenger", description: "Complete your first challenge", icon: "Swords", color: "bg-red-500", category: "challenge", requirement: 1, sortOrder: 30 },
      { id: "win_5", name: "Battle Victor", description: "Win 5 challenges", icon: "Trophy", color: "bg-amber-600", category: "challenge", requirement: 5, sortOrder: 31 },
      
      // Contribution badges
      { id: "contributor", name: "Contributor", description: "Have a quote suggestion approved", icon: "Sparkles", color: "bg-teal-500", category: "achievement", sortOrder: 40 },
    ];

    for (const badge of badgeDefinitions) {
      await db.insert(badges).values(badge).onConflictDoNothing();
    }
  }

  async getUserBadges(userId: string): Promise<(UserBadge & { badge: Badge })[]> {
    const results = await db
      .select()
      .from(userBadges)
      .innerJoin(badges, eq(userBadges.badgeId, badges.id))
      .where(eq(userBadges.userId, userId))
      .orderBy(desc(userBadges.earnedAt));
    
    return results.map(r => ({
      ...r.user_badges,
      badge: r.badges,
    }));
  }

  async awardBadge(userId: string, badgeId: string): Promise<UserBadge | null> {
    const hasIt = await this.hasUserBadge(userId, badgeId);
    if (hasIt) return null;
    
    const [userBadge] = await db.insert(userBadges).values({
      userId,
      badgeId,
    }).returning();
    
    return userBadge;
  }

  async hasUserBadge(userId: string, badgeId: string): Promise<boolean> {
    const [existing] = await db
      .select()
      .from(userBadges)
      .where(and(eq(userBadges.userId, userId), eq(userBadges.badgeId, badgeId)));
    return !!existing;
  }

  // Streak operations
  async recordUserActivity(userId: string): Promise<UserDailyActivity> {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD in UTC
    
    // Use upsert pattern to handle race conditions safely
    const [existing] = await db
      .select()
      .from(userDailyActivity)
      .where(eq(userDailyActivity.userId, userId));
    
    if (!existing) {
      // First activity ever - use onConflictDoNothing to handle race conditions
      try {
        const [newActivity] = await db
          .insert(userDailyActivity)
          .values({
            userId,
            lastActivityDate: today,
            currentStreak: 1,
            longestStreak: 1,
          })
          .onConflictDoNothing()
          .returning();
        
        // If insert was ignored due to conflict, fetch the existing record
        if (!newActivity) {
          const [refetched] = await db
            .select()
            .from(userDailyActivity)
            .where(eq(userDailyActivity.userId, userId));
          if (refetched) {
            // Award badges for existing streak if needed
            await this.checkAndAwardStreakBadges(userId, refetched.currentStreak);
            return refetched;
          }
          throw new Error("Failed to create or find activity record");
        }
        
        // Award streak badges if applicable
        await this.checkAndAwardStreakBadges(userId, 1);
        return newActivity;
      } catch (err) {
        // If insert failed due to race condition, fetch existing
        const [refetched] = await db
          .select()
          .from(userDailyActivity)
          .where(eq(userDailyActivity.userId, userId));
        if (refetched) return refetched;
        throw err;
      }
    }
    
    // Already recorded activity today - no update needed
    if (existing.lastActivityDate === today) {
      return existing;
    }
    
    // Calculate yesterday's date in UTC
    const yesterday = new Date();
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    let newStreak: number;
    if (existing.lastActivityDate === yesterdayStr) {
      // Consecutive day - increment streak
      newStreak = existing.currentStreak + 1;
    } else {
      // Streak broken - reset to 1
      newStreak = 1;
    }
    
    const newLongest = Math.max(existing.longestStreak, newStreak);
    
    // Update with condition to prevent race conditions
    const [updated] = await db
      .update(userDailyActivity)
      .set({
        lastActivityDate: today,
        currentStreak: newStreak,
        longestStreak: newLongest,
        updatedAt: new Date(),
      })
      .where(and(
        eq(userDailyActivity.userId, userId),
        eq(userDailyActivity.lastActivityDate, existing.lastActivityDate) // Optimistic lock
      ))
      .returning();
    
    // If update failed (race condition), just return what we have
    if (!updated) {
      const [refetched] = await db
        .select()
        .from(userDailyActivity)
        .where(eq(userDailyActivity.userId, userId));
      return refetched || existing;
    }
    
    // Check and award streak badges
    await this.checkAndAwardStreakBadges(userId, newStreak);
    
    return updated;
  }

  private async checkAndAwardStreakBadges(userId: string, streak: number): Promise<void> {
    const streakBadges = [
      { streak: 3, badgeId: 'streak_3' },
      { streak: 7, badgeId: 'streak_7' },
      { streak: 14, badgeId: 'streak_14' },
      { streak: 30, badgeId: 'streak_30' },
    ];
    
    for (const { streak: required, badgeId } of streakBadges) {
      if (streak >= required) {
        await this.awardBadge(userId, badgeId);
      }
    }
  }

  async getUserStreak(userId: string): Promise<UserDailyActivity | null> {
    const [activity] = await db
      .select()
      .from(userDailyActivity)
      .where(eq(userDailyActivity.userId, userId));
    
    if (!activity) return null;
    
    // Check if streak is still valid (last activity was today or yesterday)
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    if (activity.lastActivityDate !== today && activity.lastActivityDate !== yesterdayStr) {
      // Streak has expired, return with current streak as 0
      return {
        ...activity,
        currentStreak: 0,
      };
    }
    
    return activity;
  }

  // Trial operations
  async startTrial(userId: string): Promise<User> {
    const now = new Date();
    const trialEnds = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 days
    
    const [user] = await db
      .update(users)
      .set({
        trialStartedAt: now,
        trialEndsAt: trialEnds,
        updatedAt: now,
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async hasActiveTrial(userId: string): Promise<boolean> {
    const user = await this.getUser(userId);
    if (!user || !user.trialEndsAt) return false;
    return new Date() < user.trialEndsAt;
  }

  // Refund operations
  async createRefundRequest(userId: string, reason: string | null): Promise<RefundRequest> {
    // Check for existing pending request to prevent duplicates (race condition protection)
    const existingPending = await db
      .select()
      .from(refundRequests)
      .where(and(eq(refundRequests.userId, userId), eq(refundRequests.status, "pending")));
    
    if (existingPending.length > 0) {
      throw new Error("A refund request is already pending");
    }
    
    const [request] = await db
      .insert(refundRequests)
      .values({ userId, reason })
      .returning();
    return request;
  }

  async getUserRefundRequests(userId: string): Promise<RefundRequest[]> {
    return await db
      .select()
      .from(refundRequests)
      .where(eq(refundRequests.userId, userId))
      .orderBy(desc(refundRequests.createdAt));
  }

  async getPendingRefundRequests(): Promise<RefundRequest[]> {
    return await db
      .select()
      .from(refundRequests)
      .where(eq(refundRequests.status, "pending"))
      .orderBy(desc(refundRequests.createdAt));
  }

  async updateRefundRequestStatus(id: string, status: string, stripeRefundId?: string): Promise<RefundRequest | undefined> {
    const [updated] = await db
      .update(refundRequests)
      .set({
        status,
        stripeRefundId: stripeRefundId || null,
        processedAt: new Date(),
      })
      .where(eq(refundRequests.id, id))
      .returning();
    return updated;
  }

  async isEligibleForRefund(userId: string): Promise<{ eligible: boolean; reason?: string; daysRemaining?: number }> {
    const user = await this.getUser(userId);
    
    if (!user) {
      return { eligible: false, reason: "User not found" };
    }
    
    if (!user.isPremium) {
      return { eligible: false, reason: "No active premium subscription" };
    }
    
    if (!user.premiumPurchasedAt) {
      return { eligible: false, reason: "Purchase date not recorded" };
    }
    
    // Check for existing pending refund request
    const existingRequests = await this.getUserRefundRequests(userId);
    const pendingRequest = existingRequests.find(r => r.status === "pending");
    if (pendingRequest) {
      return { eligible: false, reason: "Refund request already pending" };
    }
    
    // Check for previously approved refund (prevent re-purchase abuse)
    const approvedRequest = existingRequests.find(r => r.status === "approved");
    if (approvedRequest) {
      return { eligible: false, reason: "Refund already issued" };
    }
    
    // Check 14-day window
    const purchaseDate = new Date(user.premiumPurchasedAt);
    const now = new Date();
    const daysSincePurchase = Math.floor((now.getTime() - purchaseDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysSincePurchase > 14) {
      return { eligible: false, reason: "14-day guarantee period has expired" };
    }
    
    return { 
      eligible: true, 
      daysRemaining: 14 - daysSincePurchase 
    };
  }

  async recordPremiumPurchase(userId: string, productType: string, subscriptionPeriodEnd?: Date, purchasedAt: Date = new Date()): Promise<void> {
    await db
      .update(users)
      .set({
        isPremium: 1,
        premiumPurchasedAt: purchasedAt,
        premiumProductType: productType,
        subscriptionCurrentPeriodEnd: subscriptionPeriodEnd ?? null,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async setPremiumEntitlement(userId: string, productType: string, subscriptionPeriodEnd?: Date): Promise<void> {
    await db
      .update(users)
      .set({
        isPremium: 1,
        premiumProductType: productType,
        subscriptionCurrentPeriodEnd: subscriptionPeriodEnd ?? null,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async revokePremium(userId: string): Promise<void> {
    await db
      .update(users)
      .set({
        isPremium: 0,
        subscriptionCurrentPeriodEnd: null,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async updateSubscriptionPeriodEnd(userId: string, periodEnd: Date | null): Promise<void> {
    await db
      .update(users)
      .set({
        subscriptionCurrentPeriodEnd: periodEnd,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async getUserByStripeCustomerId(customerId: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.stripeCustomerId, customerId))
      .limit(1);
    return user;
  }

  async isStripeSessionUsed(sessionId: string): Promise<boolean> {
    const result = await db.execute(
      sql`SELECT 1 FROM used_stripe_session_ids WHERE session_id = ${sessionId} LIMIT 1`
    );
    return result.rows.length > 0;
  }

  async markStripeSessionUsed(sessionId: string, userId: string): Promise<void> {
    await db.execute(
      sql`INSERT INTO used_stripe_session_ids (session_id, user_id, used_at) VALUES (${sessionId}, ${userId}, NOW()) ON CONFLICT (session_id) DO NOTHING`
    );
  }

  async createPendingCheckoutSession(stripeSessionId: string, userId: string): Promise<void> {
    await db.execute(
      sql`INSERT INTO pending_checkout_sessions (stripe_session_id, user_id, created_at) VALUES (${stripeSessionId}, ${userId}, NOW()) ON CONFLICT (stripe_session_id) DO NOTHING`
    );
  }

  async hasPendingCheckoutSession(stripeSessionId: string, userId: string): Promise<boolean> {
    const result = await db.execute(
      sql`SELECT 1 FROM pending_checkout_sessions WHERE stripe_session_id = ${stripeSessionId} AND user_id = ${userId} LIMIT 1`
    );
    return result.rows.length > 0;
  }

  // Atomically consume the pending record. Returns true if the record existed for this user.
  async consumePendingCheckoutSession(stripeSessionId: string, userId: string): Promise<boolean> {
    const result = await db.execute(
      sql`DELETE FROM pending_checkout_sessions WHERE stripe_session_id = ${stripeSessionId} AND user_id = ${userId} RETURNING stripe_session_id`
    );
    return result.rows.length > 0;
  }

  async ensureStripeEntitlementEventTable(): Promise<void> {
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS stripe_entitlement_events (
        customer_id varchar PRIMARY KEY,
        event_id varchar NOT NULL,
        event_created bigint NOT NULL,
        event_priority integer NOT NULL,
        event_type varchar NOT NULL,
        updated_at timestamp DEFAULT NOW()
      )
    `);
  }

  private async applyStripeEntitlementEventInTransaction(
    tx: any,
    userId: string,
    customerId: string,
    eventId: string,
    eventCreated: number,
    priority: number,
    productType: string | null,
    subscriptionPeriodEnd?: Date,
    purchasedAt?: Date,
  ): Promise<boolean> {
    const accepted = await tx.execute(sql`
      INSERT INTO stripe_entitlement_events
        (customer_id, event_id, event_created, event_priority, event_type, updated_at)
      VALUES
        (${customerId}, ${eventId}, ${eventCreated}, ${priority}, ${productType ?? 'revoked'}, NOW())
      ON CONFLICT (customer_id) DO UPDATE SET
        event_id = EXCLUDED.event_id,
        event_created = EXCLUDED.event_created,
        event_priority = EXCLUDED.event_priority,
        event_type = EXCLUDED.event_type,
        updated_at = NOW()
      WHERE
        EXCLUDED.event_created > stripe_entitlement_events.event_created
        OR (
          EXCLUDED.event_created = stripe_entitlement_events.event_created
          AND EXCLUDED.event_priority > stripe_entitlement_events.event_priority
        )
      RETURNING customer_id
    `);
    if (accepted.rows.length === 0) return false;

    if (productType) {
      const update: Record<string, unknown> = {
        isPremium: 1,
        premiumProductType: productType,
        subscriptionCurrentPeriodEnd: subscriptionPeriodEnd ?? null,
        updatedAt: new Date(),
      };
      if (purchasedAt) update.premiumPurchasedAt = purchasedAt;
      await tx.update(users).set(update).where(eq(users.id, userId));
    } else {
      await tx
        .update(users)
        .set({
          isPremium: 0,
          subscriptionCurrentPeriodEnd: null,
          updatedAt: new Date(),
        })
        .where(eq(users.id, userId));
    }
    return true;
  }

  async applyStripeEntitlementEvent(
    userId: string,
    customerId: string,
    eventId: string,
    eventCreated: number,
    priority: number,
    productType: string | null,
    subscriptionPeriodEnd?: Date,
    purchasedAt?: Date,
  ): Promise<boolean> {
    return db.transaction(tx => this.applyStripeEntitlementEventInTransaction(
      tx,
      userId,
      customerId,
      eventId,
      eventCreated,
      priority,
      productType,
      subscriptionPeriodEnd,
      purchasedAt,
    ));
  }

  async finalizePremiumPurchase(
    stripeSessionId: string,
    userId: string,
    customerId: string,
    productType: string,
    purchasedAt: Date,
    subscriptionPeriodEnd?: Date,
  ): Promise<{ finalized: boolean; entitlementApplied: boolean }> {
    return db.transaction(async (tx) => {
      const pending = await tx.execute(
        sql`DELETE FROM pending_checkout_sessions WHERE stripe_session_id = ${stripeSessionId} AND user_id = ${userId} RETURNING stripe_session_id`
      );
      if (pending.rows.length === 0) return { finalized: false, entitlementApplied: false };

      await tx.execute(
        sql`INSERT INTO used_stripe_session_ids (session_id, user_id, used_at) VALUES (${stripeSessionId}, ${userId}, NOW()) ON CONFLICT (session_id) DO NOTHING`
      );

      const entitlementApplied = await this.applyStripeEntitlementEventInTransaction(
        tx,
        userId,
        customerId,
        `checkout:${stripeSessionId}`,
        Math.floor(purchasedAt.getTime() / 1000),
        1,
        productType,
        subscriptionPeriodEnd,
        purchasedAt,
      );
      return { finalized: true, entitlementApplied };
    });
  }
}

export const storage = new DatabaseStorage();
