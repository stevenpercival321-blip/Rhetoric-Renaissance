import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertQuizResultSchema, insertUserProgressSchema } from "@shared/schema";
import { stripeService } from "./stripeService";
import { getStripePublishableKey } from "./stripeClient";
import { z } from "zod";
import { figures, type Figure } from "@shared/figures";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', async (req: any, res) => {
    try {
      // Check if user is authenticated
      if (!req.isAuthenticated() || !req.user?.claims?.sub) {
        return res.json(null);
      }
      
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Quiz results routes
  app.post('/api/quiz-results', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertQuizResultSchema.parse({
        ...req.body,
        userId,
      });
      
      const result = await storage.createQuizResult(validatedData);
      res.json(result);
    } catch (error) {
      console.error("Error creating quiz result:", error);
      res.status(400).json({ message: "Failed to create quiz result" });
    }
  });

  app.get('/api/quiz-results', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const results = await storage.getUserQuizResults(userId, limit);
      res.json(results);
    } catch (error) {
      console.error("Error fetching quiz results:", error);
      res.status(500).json({ message: "Failed to fetch quiz results" });
    }
  });

  // User progress routes
  app.get('/api/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ message: "Failed to fetch user progress" });
    }
  });

  app.post('/api/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertUserProgressSchema.parse({
        ...req.body,
        userId,
      });
      
      const progress = await storage.updateUserProgress(validatedData);
      res.json(progress);
    } catch (error) {
      console.error("Error updating user progress:", error);
      res.status(400).json({ message: "Failed to update user progress" });
    }
  });

  // Stripe routes
  app.get('/api/stripe/publishable-key', async (req, res) => {
    try {
      const key = await getStripePublishableKey();
      res.json({ publishableKey: key });
    } catch (error) {
      console.error("Error getting Stripe key:", error);
      res.status(500).json({ message: "Failed to get Stripe key" });
    }
  });

  app.get('/api/products', async (req, res) => {
    try {
      const products = await stripeService.listProductsWithPrices();
      res.json({ data: products });
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.post('/api/checkout', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const { priceId, isSubscription } = req.body;

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      let customerId = user.stripeCustomerId;
      if (!customerId) {
        const customer = await stripeService.createCustomer(user.email || '', userId);
        await storage.updateUserStripeCustomerId(userId, customer.id);
        customerId = customer.id;
      }

      const session = await stripeService.createCheckoutSession(
        customerId,
        priceId,
        `${req.protocol}://${req.get('host')}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        `${req.protocol}://${req.get('host')}/checkout/cancel`,
        isSubscription
      );

      res.json({ url: session.url });
    } catch (error: any) {
      console.error("Error creating checkout session:", error);
      const errorMessage = error?.message || "Unknown error";
      const errorType = error?.type || "unknown";
      res.status(500).json({ 
        message: "Failed to create checkout session",
        error: errorMessage,
        type: errorType
      });
    }
  });

  app.post('/api/verify-payment', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { sessionId } = req.body;

      if (!sessionId) {
        return res.status(400).json({ message: "Session ID required" });
      }

      const user = await storage.getUser(userId);
      if (!user || !user.stripeCustomerId) {
        return res.status(400).json({ message: "No Stripe customer found for user" });
      }

      const result = await stripeService.verifyCheckoutSession(sessionId, user.stripeCustomerId);
      
      if (result.valid) {
        await storage.upgradeToPremium(userId);
        res.json({ success: true, isPremium: true });
      } else {
        console.log(`Payment verification failed: ${result.reason}`);
        res.json({ success: false, isPremium: false, reason: result.reason });
      }
    } catch (error) {
      console.error("Error verifying payment:", error);
      res.status(500).json({ message: "Failed to verify payment" });
    }
  });

  // Username routes
  app.post('/api/username', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { username } = req.body;

      if (!username || username.length < 3 || username.length > 20) {
        return res.status(400).json({ message: "Username must be 3-20 characters" });
      }

      // Check if username is already taken
      const existing = await storage.getUserByUsername(username);
      if (existing && existing.id !== userId) {
        return res.status(409).json({ message: "Username already taken" });
      }

      const user = await storage.updateUsername(userId, username);
      res.json(user);
    } catch (error) {
      console.error("Error updating username:", error);
      res.status(500).json({ message: "Failed to update username" });
    }
  });

  app.get('/api/users/search', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const query = req.query.q as string;

      if (!query || query.length < 2) {
        return res.json([]);
      }

      const users = await storage.searchUsersByUsername(query, userId);
      // Filter out current user and return minimal info
      res.json(users.filter(u => u.id !== userId).map(u => ({
        id: u.id,
        username: u.username,
        firstName: u.firstName,
        profileImageUrl: u.profileImageUrl,
      })));
    } catch (error) {
      console.error("Error searching users:", error);
      res.status(500).json({ message: "Failed to search users" });
    }
  });

  // Battle routes (premium only)
  const requirePremium = async (req: any, res: any, next: any) => {
    const userId = req.user.claims.sub;
    const user = await storage.getUser(userId);
    if (!user?.isPremium) {
      return res.status(403).json({ message: "Premium subscription required" });
    }
    next();
  };

  app.post('/api/battles', isAuthenticated, requirePremium, async (req: any, res) => {
    try {
      const challengerId = req.user.claims.sub;
      const { opponentId, difficulty, questionCount } = req.body;

      // Validate opponent exists and is premium
      const opponent = await storage.getUser(opponentId);
      if (!opponent) {
        return res.status(404).json({ message: "Opponent not found" });
      }
      if (!opponent.isPremium) {
        return res.status(400).json({ message: "Opponent must be a premium subscriber" });
      }

      // Generate questions for the battle
      const validDifficulty = difficulty || "All";
      const count = Math.min(questionCount || 10, 20);
      
      // Filter figures by difficulty
      let availableFigures = figures;
      if (validDifficulty !== "All") {
        availableFigures = figures.filter(f => f.difficulty === validDifficulty);
      }

      // Shuffle and pick questions
      const shuffled = [...availableFigures].sort(() => Math.random() - 0.5);
      const selectedFigures = shuffled.slice(0, count);

      // Create question objects with all options
      const questions = selectedFigures.map((figure, index) => {
        // Generate wrong options from other figures
        const otherFigures = figures.filter(f => f.id !== figure.id);
        const wrongOptions = otherFigures
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map(f => f.definition);

        const allOptions = [figure.definition, ...wrongOptions].sort(() => Math.random() - 0.5);

        return {
          battleId: "", // Will be set after battle creation
          orderIndex: index,
          figureId: figure.id,
          questionType: "definition" as const,
          correctAnswer: figure.definition,
          options: allOptions,
        };
      });

      const battle = await storage.createBattle(
        {
          challengerId,
          opponentId,
          difficulty: validDifficulty,
          questionCount: count,
          status: "pending",
        },
        questions
      );

      res.json(battle);
    } catch (error) {
      console.error("Error creating battle:", error);
      res.status(500).json({ message: "Failed to create battle" });
    }
  });

  app.get('/api/battles', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const status = req.query.status as string | undefined;
      const battles = await storage.getUserBattles(userId, status);
      
      // Enrich with user info
      const enrichedBattles = await Promise.all(battles.map(async (battle) => {
        const challenger = await storage.getUser(battle.challengerId);
        const opponent = await storage.getUser(battle.opponentId);
        return {
          ...battle,
          challenger: challenger ? { id: challenger.id, username: challenger.username, firstName: challenger.firstName } : null,
          opponent: opponent ? { id: opponent.id, username: opponent.username, firstName: opponent.firstName } : null,
        };
      }));
      
      res.json(enrichedBattles);
    } catch (error) {
      console.error("Error fetching battles:", error);
      res.status(500).json({ message: "Failed to fetch battles" });
    }
  });

  app.get('/api/battles/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const battle = await storage.getBattle(req.params.id);
      
      if (!battle) {
        return res.status(404).json({ message: "Battle not found" });
      }

      // Check if user is part of this battle
      if (battle.challengerId !== userId && battle.opponentId !== userId) {
        return res.status(403).json({ message: "Not authorized to view this battle" });
      }

      const challenger = await storage.getUser(battle.challengerId);
      const opponent = await storage.getUser(battle.opponentId);

      res.json({
        ...battle,
        challenger: challenger ? { id: challenger.id, username: challenger.username, firstName: challenger.firstName } : null,
        opponent: opponent ? { id: opponent.id, username: opponent.username, firstName: opponent.firstName } : null,
      });
    } catch (error) {
      console.error("Error fetching battle:", error);
      res.status(500).json({ message: "Failed to fetch battle" });
    }
  });

  app.get('/api/battles/:id/questions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const battle = await storage.getBattle(req.params.id);
      
      if (!battle) {
        return res.status(404).json({ message: "Battle not found" });
      }

      // Check if user is part of this battle
      if (battle.challengerId !== userId && battle.opponentId !== userId) {
        return res.status(403).json({ message: "Not authorized to view this battle" });
      }

      // Battle must be active
      if (battle.status !== "active" && battle.status !== "pending") {
        return res.status(400).json({ message: "Battle is not active" });
      }

      const questions = await storage.getBattleQuestions(req.params.id);
      
      // Return questions with figure info including correct answer for client-side validation
      const questionsWithFigures = questions.map(q => {
        const figure = figures.find(f => f.id === q.figureId);
        return {
          orderIndex: q.orderIndex,
          figureName: figure?.name || "Unknown",
          figureExample: figure?.example || "",
          options: q.options,
          correctAnswer: q.correctAnswer,
        };
      });

      res.json(questionsWithFigures);
    } catch (error) {
      console.error("Error fetching battle questions:", error);
      res.status(500).json({ message: "Failed to fetch battle questions" });
    }
  });

  app.post('/api/battles/:id/accept', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const battle = await storage.getBattle(req.params.id);
      
      if (!battle) {
        return res.status(404).json({ message: "Battle not found" });
      }

      // Only opponent can accept
      if (battle.opponentId !== userId) {
        return res.status(403).json({ message: "Only the challenged player can accept" });
      }

      if (battle.status !== "pending") {
        return res.status(400).json({ message: "Battle is not pending" });
      }

      const updated = await storage.acceptBattle(battle.id);
      res.json(updated);
    } catch (error) {
      console.error("Error accepting battle:", error);
      res.status(500).json({ message: "Failed to accept battle" });
    }
  });

  app.post('/api/battles/:id/decline', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const battle = await storage.getBattle(req.params.id);
      
      if (!battle) {
        return res.status(404).json({ message: "Battle not found" });
      }

      // Only opponent can decline
      if (battle.opponentId !== userId) {
        return res.status(403).json({ message: "Only the challenged player can decline" });
      }

      if (battle.status !== "pending") {
        return res.status(400).json({ message: "Battle is not pending" });
      }

      const updated = await storage.declineBattle(battle.id);
      res.json(updated);
    } catch (error) {
      console.error("Error declining battle:", error);
      res.status(500).json({ message: "Failed to decline battle" });
    }
  });

  app.post('/api/battles/:id/submit', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { score } = req.body;
      const battle = await storage.getBattle(req.params.id);
      
      if (!battle) {
        return res.status(404).json({ message: "Battle not found" });
      }

      // Check if user is part of this battle
      if (battle.challengerId !== userId && battle.opponentId !== userId) {
        return res.status(403).json({ message: "Not authorized for this battle" });
      }

      if (battle.status !== "active") {
        return res.status(400).json({ message: "Battle is not active" });
      }

      // Check if user already submitted
      const isChallenger = battle.challengerId === userId;
      if ((isChallenger && battle.challengerCompletedAt) || (!isChallenger && battle.opponentCompletedAt)) {
        return res.status(400).json({ message: "Already submitted score for this battle" });
      }

      const updated = await storage.submitBattleScore(battle.id, userId, score);
      res.json(updated);
    } catch (error) {
      console.error("Error submitting battle score:", error);
      res.status(500).json({ message: "Failed to submit score" });
    }
  });

  return httpServer;
}
