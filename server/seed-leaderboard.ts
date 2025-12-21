import { db } from "./db";
import { users, quizResults } from "@shared/schema";
import { sql } from "drizzle-orm";

const fakeScholars = [
  { username: "WillShakespeare", totalPoints: 2450 },
  { username: "FrancisBacon", totalPoints: 2180 },
  { username: "BenJonson", totalPoints: 1920 },
  { username: "ChristoMarlowe", totalPoints: 1755 },
  { username: "PhilipSidney", totalPoints: 1640 },
  { username: "EdmundSpenser", totalPoints: 1480 },
  { username: "JohnDonne", totalPoints: 1350 },
  { username: "MaryWroth", totalPoints: 1220 },
];

export async function seedLeaderboard() {
  console.log("Seeding leaderboard with fictional scholars...");

  for (const scholar of fakeScholars) {
    const id = `seed_${scholar.username.toLowerCase()}`;
    
    const existing = await db.select().from(users).where(sql`${users.id} = ${id}`);
    if (existing.length > 0) {
      console.log(`Scholar ${scholar.username} already exists, skipping...`);
      continue;
    }

    await db.insert(users).values({
      id,
      username: scholar.username,
      email: `${scholar.username.toLowerCase()}@fictional.edu`,
      isPremium: 1,
    });

    const quizzesNeeded = Math.ceil(scholar.totalPoints / 100);
    for (let i = 0; i < quizzesNeeded; i++) {
      const difficulty = i % 3 === 0 ? "Master" : i % 2 === 0 ? "Scholar" : "Apprentice";
      const multiplier = difficulty === "Master" ? 2 : difficulty === "Scholar" ? 1.5 : 1;
      const score = Math.floor((100 / multiplier) / 10);
      
      await db.insert(quizResults).values({
        userId: id,
        gameMode: "solo",
        difficulty,
        questionCount: 10,
        score,
      });
    }

    console.log(`Created ${scholar.username} with ~${scholar.totalPoints} points`);
  }

  console.log("Leaderboard seeding complete!");
}

seedLeaderboard()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
  });
