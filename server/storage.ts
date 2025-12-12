import {
  users,
  quizResults,
  userProgress,
  type User,
  type UpsertUser,
  type QuizResult,
  type InsertQuizResult,
  type UserProgress,
  type InsertUserProgress,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStripeCustomerId(userId: string, stripeCustomerId: string): Promise<void>;
  upgradeToPremium(userId: string): Promise<void>;
  
  // Quiz results operations
  createQuizResult(result: InsertQuizResult): Promise<QuizResult>;
  getUserQuizResults(userId: string, limit?: number): Promise<QuizResult[]>;
  
  // User progress operations
  updateUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getFigureProgress(userId: string, figureId: string): Promise<UserProgress | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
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
}

export const storage = new DatabaseStorage();
