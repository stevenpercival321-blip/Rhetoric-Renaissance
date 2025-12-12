import {
  users,
  quizResults,
  userProgress,
  battles,
  battleQuestions,
  type User,
  type UpsertUser,
  type QuizResult,
  type InsertQuizResult,
  type UserProgress,
  type InsertUserProgress,
  type Battle,
  type InsertBattle,
  type BattleQuestion,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, or, ilike } from "drizzle-orm";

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
  
  // Username operations
  updateUsername(userId: string, username: string): Promise<User>;
  searchUsersByUsername(query: string, excludeUserId: string): Promise<User[]>;
  getUserByUsername(username: string): Promise<User | undefined>;
  
  // Battle operations
  createBattle(battle: InsertBattle, questions: Omit<BattleQuestion, 'id'>[]): Promise<Battle>;
  getBattle(battleId: string): Promise<Battle | undefined>;
  getBattleQuestions(battleId: string): Promise<BattleQuestion[]>;
  getUserBattles(userId: string, status?: string): Promise<Battle[]>;
  acceptBattle(battleId: string): Promise<Battle>;
  declineBattle(battleId: string): Promise<Battle>;
  submitBattleScore(battleId: string, userId: string, score: number): Promise<Battle>;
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

  // Username operations
  async updateUsername(userId: string, username: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ username, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async searchUsersByUsername(query: string, excludeUserId: string): Promise<User[]> {
    return await db
      .select()
      .from(users)
      .where(and(
        ilike(users.username, `%${query}%`),
        eq(users.isPremium, 1)
      ))
      .limit(10);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.username, username));
    return user;
  }

  // Battle operations
  async createBattle(battleData: InsertBattle, questions: Omit<BattleQuestion, 'id'>[]): Promise<Battle> {
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);
    
    const [battle] = await db
      .insert(battles)
      .values({ ...battleData, expiresAt })
      .returning();
    
    if (questions.length > 0) {
      await db.insert(battleQuestions).values(
        questions.map(q => ({ ...q, battleId: battle.id }))
      );
    }
    
    return battle;
  }

  async getBattle(battleId: string): Promise<Battle | undefined> {
    const [battle] = await db
      .select()
      .from(battles)
      .where(eq(battles.id, battleId));
    return battle;
  }

  async getBattleQuestions(battleId: string): Promise<BattleQuestion[]> {
    return await db
      .select()
      .from(battleQuestions)
      .where(eq(battleQuestions.battleId, battleId))
      .orderBy(battleQuestions.orderIndex);
  }

  async getUserBattles(userId: string, status?: string): Promise<Battle[]> {
    const conditions = [
      or(
        eq(battles.challengerId, userId),
        eq(battles.opponentId, userId)
      )
    ];
    
    if (status) {
      conditions.push(eq(battles.status, status));
    }
    
    return await db
      .select()
      .from(battles)
      .where(and(...conditions))
      .orderBy(desc(battles.createdAt));
  }

  async acceptBattle(battleId: string): Promise<Battle> {
    const [battle] = await db
      .update(battles)
      .set({ status: "active" })
      .where(eq(battles.id, battleId))
      .returning();
    return battle;
  }

  async declineBattle(battleId: string): Promise<Battle> {
    const [battle] = await db
      .update(battles)
      .set({ status: "declined" })
      .where(eq(battles.id, battleId))
      .returning();
    return battle;
  }

  async submitBattleScore(battleId: string, odlUserId: string, score: number): Promise<Battle> {
    const battle = await this.getBattle(battleId);
    if (!battle) throw new Error("Battle not found");
    
    const isChallenger = battle.challengerId === odlUserId;
    const now = new Date();
    
    const updates: Partial<Battle> = isChallenger
      ? { challengerScore: score, challengerCompletedAt: now }
      : { opponentScore: score, opponentCompletedAt: now };
    
    // Check if both players have completed
    const otherCompleted = isChallenger ? battle.opponentCompletedAt : battle.challengerCompletedAt;
    const otherScore = isChallenger ? battle.opponentScore : battle.challengerScore;
    
    if (otherCompleted && otherScore !== null) {
      updates.status = "completed";
      // Determine winner
      if (score > otherScore) {
        updates.winnerId = odlUserId;
      } else if (otherScore > score) {
        updates.winnerId = isChallenger ? battle.opponentId : battle.challengerId;
      }
      // If equal, winnerId stays null (draw)
    }
    
    const [updated] = await db
      .update(battles)
      .set(updates)
      .where(eq(battles.id, battleId))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
