import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Medal, Award } from "lucide-react";

const fakeLeaderboard = [
  { rank: 1, username: "WillOfStratford", score: 847, streak: 12 },
  { rank: 2, username: "QueenBess1558", score: 792, streak: 8 },
  { rank: 3, username: "FrancisB_Verulam", score: 756, streak: 15 },
  { rank: 4, username: "MarloweMuse", score: 698, streak: 6 },
  { rank: 5, username: "SirPhilipS", score: 654, streak: 9 },
  { rank: 6, username: "BenJonson1616", score: 621, streak: 4 },
  { rank: 7, username: "EdmundSpenser", score: 589, streak: 7 },
  { rank: 8, username: "LadyMontague", score: 567, streak: 5 },
];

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
  return (
    <Card className="bg-card/50 backdrop-blur border-stone-300" data-testid="card-leaderboard">
      <CardHeader className="text-center pb-2">
        <CardTitle className="font-serif text-xl flex items-center justify-center gap-2">
          <Trophy className="w-5 h-5 text-gold" />
          Top Scholars
        </CardTitle>
        <p className="text-sm text-muted-foreground font-serif">This Week's Masters of Eloquence</p>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        <div className="space-y-2">
          {fakeLeaderboard.map((entry) => (
            <div
              key={entry.rank}
              className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
                entry.rank <= 3 ? "bg-primary/5" : "hover:bg-primary/5"
              }`}
              data-testid={`leaderboard-entry-${entry.rank}`}
            >
              <div className="flex-shrink-0 w-6 flex justify-center">
                {getRankIcon(entry.rank)}
              </div>
              <div className="flex-grow min-w-0">
                <p className={`font-serif truncate ${entry.rank <= 3 ? "font-semibold" : ""}`}>
                  {entry.username}
                </p>
              </div>
              <div className="flex-shrink-0 text-right">
                <p className="font-serif font-bold text-primary">{entry.score}</p>
                <p className="text-xs text-muted-foreground">{entry.streak} day streak</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-center text-muted-foreground mt-4 font-serif italic">
          Sign in and take quizzes to join the leaderboard
        </p>
      </CardContent>
    </Card>
  );
}
