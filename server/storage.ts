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
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, lte, or, gte, count } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStripeCustomerId(userId: string, stripeCustomerId: string): Promise<void>;
  upgradeToPremium(userId: string): Promise<void>;
  updateEmailReminders(userId: string, enabled: boolean): Promise<void>;
  getUsersWithDueReminders(): Promise<Array<{ userId: string; email: string; firstName: string | null; dueCount: number; figureIds: string[] }>>;
  updateStreak(userId: string): Promise<{ currentStreak: number; longestStreak: number; isNewDay: boolean }>;
  
  // Quiz results operations
  createQuizResult(result: InsertQuizResult): Promise<QuizResult>;
  getUserQuizResults(userId: string, limit?: number): Promise<QuizResult[]>;
  getTodayQuizCount(userId: string): Promise<number>;
  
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

  async updateStreak(userId: string): Promise<{ currentStreak: number; longestStreak: number; isNewDay: boolean }> {
    try {
      const user = await this.getUser(userId);
      if (!user) {
        return { currentStreak: 0, longestStreak: 0, isNewDay: false };
      }

      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      // Handle case where columns might not exist in production
      const lastActivity = (user as any).lastActivityDate ? new Date((user as any).lastActivityDate) : null;
      const lastActivityDay = lastActivity ? new Date(lastActivity.getFullYear(), lastActivity.getMonth(), lastActivity.getDate()) : null;

      let currentStreak = (user as any).currentStreak || 0;
      let longestStreak = (user as any).longestStreak || 0;
      let isNewDay = false;

      if (!lastActivityDay) {
        currentStreak = 1;
        isNewDay = true;
      } else {
        const daysDiff = Math.floor((today.getTime() - lastActivityDay.getTime()) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === 0) {
          isNewDay = false;
        } else if (daysDiff === 1) {
          currentStreak += 1;
          isNewDay = true;
        } else {
          currentStreak = 1;
          isNewDay = true;
        }
      }

      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
      }

      await db
        .update(users)
        .set({ 
          currentStreak, 
          longestStreak, 
          lastActivityDate: now,
          updatedAt: now 
        })
        .where(eq(users.id, userId));

      console.log(`[Streak] User ${userId}: current=${currentStreak}, longest=${longestStreak}, isNewDay=${isNewDay}`);
      return { currentStreak, longestStreak, isNewDay };
    } catch (error) {
      console.error('[Streak] Error updating streak (columns may not exist):', error);
      return { currentStreak: 0, longestStreak: 0, isNewDay: false };
    }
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

  async getTodayQuizCount(userId: string): Promise<number> {
    const todayStart = new Date();
    todayStart.setUTCHours(0, 0, 0, 0);
    
    const result = await db
      .select({ count: count() })
      .from(quizResults)
      .where(
        and(
          eq(quizResults.userId, userId),
          gte(quizResults.completedAt, todayStart)
        )
      );
    
    return result[0]?.count ?? 0;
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
      { username: "EloquentEmma", score: 2450, userId: "placeholder_1" },
      { username: "RhetoricRaj", score: 2180, userId: "placeholder_2" },
      { username: "WordsmithWill", score: 1920, userId: "placeholder_3" },
      { username: "ProseQueen", score: 1755, userId: "placeholder_4" },
      { username: "FigureFan42", score: 1640, userId: "placeholder_5" },
      { username: "OxfordOwl", score: 1480, userId: "placeholder_6" },
      { username: "SophieScribe", score: 1350, userId: "placeholder_7" },
      { username: "ClassicsCarl", score: 1220, userId: "placeholder_8" },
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
      // Progress badges (figure mastery count)
      { id: "first_quiz", name: "First Steps", description: "Complete your first quiz", icon: "BookOpen", color: "bg-green-500", category: "progress", requirement: 1, sortOrder: 1 },
      { id: "master_10", name: "Budding Orator", description: "Master 10 figures", icon: "GraduationCap", color: "bg-blue-500", category: "progress", requirement: 10, sortOrder: 2 },
      { id: "master_50", name: "Rising Rhetorician", description: "Master 50 figures", icon: "Brain", color: "bg-purple-500", category: "progress", requirement: 50, sortOrder: 3 },
      { id: "master_100", name: "Eloquent Expert", description: "Master 100 figures", icon: "Award", color: "bg-indigo-500", category: "progress", requirement: 100, sortOrder: 4 },
      { id: "master_all", name: "Master Rhetorician", description: "Master all 190+ figures", icon: "Crown", color: "bg-gradient-to-r from-purple-500 to-pink-500", category: "progress", requirement: 190, sortOrder: 5 },
      
      // Difficulty level mastery badges
      { id: "level_apprentice", name: "Apprentice Graduate", description: "Master all Apprentice-level figures", icon: "Target", color: "bg-emerald-500", category: "level", requirement: 49, sortOrder: 6 },
      { id: "level_scholar", name: "Scholar Graduate", description: "Master all Scholar-level figures", icon: "BookOpen", color: "bg-sky-500", category: "level", requirement: 70, sortOrder: 7 },
      { id: "level_master", name: "Master Graduate", description: "Master all Master-level figures", icon: "Crown", color: "bg-violet-500", category: "level", requirement: 71, sortOrder: 8 },
      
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
      { id: "streak_90", name: "Diamond Flame", description: "3 month streak", icon: "Flame", color: "bg-blue-400", category: "streak", requirement: 90, sortOrder: 24 },
      { id: "streak_180", name: "Eternal Flame", description: "6 month streak", icon: "Flame", color: "bg-pink-500", category: "streak", requirement: 180, sortOrder: 25 },
      { id: "streak_365", name: "Legendary Flame", description: "1 year streak", icon: "Flame", color: "bg-gradient-to-r from-red-500 to-orange-500", category: "streak", requirement: 365, sortOrder: 26 },
      
      // Challenge badges
      { id: "first_challenge", name: "Challenger", description: "Complete your first challenge", icon: "Swords", color: "bg-red-500", category: "challenge", requirement: 1, sortOrder: 30 },
      { id: "win_5", name: "Battle Victor", description: "Win 5 challenges", icon: "Trophy", color: "bg-amber-600", category: "challenge", requirement: 5, sortOrder: 31 },
      
      // Contribution badges
      { id: "contributor", name: "Contributor", description: "Have a quote suggestion approved", icon: "Sparkles", color: "bg-teal-500", category: "achievement", sortOrder: 40 },
      
      // Exploration & Social badges
      { id: "cartographer", name: "Garden Cartographer", description: "Study a figure from every rhetorical family", icon: "Target", color: "bg-lime-500", category: "exploration", sortOrder: 41 },
      { id: "herald", name: "Royal Herald", description: "Invite 3 friends who complete a quiz", icon: "Crown", color: "bg-fuchsia-500", category: "social", sortOrder: 42 },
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
}

export const storage = new DatabaseStorage();
