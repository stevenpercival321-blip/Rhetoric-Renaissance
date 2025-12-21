import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Medal, Award, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";

interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  userId: string;
}

interface LeaderboardData {
  leaderboard: LeaderboardEntry[];
  userRank: { rank: number; score: number } | null;
}

function getRankIcon(rank: number) {
  switch (rank) {
    case 1:
      return <Trophy className="w-5 h-5 text-yellow-500" />;
    case 2:
      return <Medal className="w-5 h-5 text-gray-400" />;
    case 3:
      return <Award className="w-5 h-5 text-amber-600" />;
    default:
      return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-muted-foreground">{rank}</span>;
  }
}

export default function Leaderboard() {
  const { user } = useAuth();
  
  const { data, isLoading } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      const res = await fetch("/api/leaderboard");
      if (!res.ok) throw new Error("Failed to fetch leaderboard");
      return res.json() as Promise<LeaderboardData>;
    },
    staleTime: 60000,
  });

  const leaderboard = data?.leaderboard || [];
  const userRank = data?.userRank;

  return (
    <Card className="bg-card/50 backdrop-blur border-stone-300" data-testid="card-leaderboard">
      <CardHeader className="text-center pb-2">
        <CardTitle className="font-serif text-xl flex items-center justify-center gap-2">
          <Trophy className="w-5 h-5 text-gold" />
          Top Scholars
        </CardTitle>
        <p className="text-sm text-muted-foreground font-serif">Masters of Eloquence</p>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground font-serif text-sm">
              No scores yet. Be the first to take a quiz!
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {leaderboard.map((entry) => (
              <div
                key={entry.userId}
                className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
                  entry.rank <= 3 ? "bg-primary/5" : "hover:bg-primary/5"
                } ${user && entry.userId === user.id ? "ring-2 ring-primary/30" : ""}`}
                data-testid={`leaderboard-entry-${entry.rank}`}
              >
                <div className="flex-shrink-0 w-6 flex justify-center">
                  {getRankIcon(entry.rank)}
                </div>
                <div className="flex-grow min-w-0">
                  <p className={`font-serif truncate ${entry.rank <= 3 ? "font-semibold" : ""}`}>
                    {entry.username}
                    {user && entry.userId === user.id && (
                      <span className="ml-2 text-xs text-primary">(You)</span>
                    )}
                  </p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <p className="font-serif font-bold text-primary">{entry.score.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">points</p>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {userRank && !leaderboard.find(e => e.userId === user?.id) && (
          <div className="mt-4 pt-4 border-t border-stone-200">
            <div className="flex items-center gap-3 p-2 rounded-lg bg-primary/5 ring-2 ring-primary/30">
              <div className="flex-shrink-0 w-6 flex justify-center">
                <span className="text-sm font-bold text-muted-foreground">#{userRank.rank}</span>
              </div>
              <div className="flex-grow min-w-0">
                <p className="font-serif truncate">
                  You
                </p>
              </div>
              <div className="flex-shrink-0 text-right">
                <p className="font-serif font-bold text-primary">{userRank.score.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">points</p>
              </div>
            </div>
          </div>
        )}

        <p className="text-xs text-center text-muted-foreground mt-4 font-serif italic">
          {user ? "Take quizzes to climb the leaderboard!" : "Sign in and take quizzes to join the leaderboard"}
        </p>
      </CardContent>
    </Card>
  );
}
