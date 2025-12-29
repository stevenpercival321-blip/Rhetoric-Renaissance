import { useQuery } from "@tanstack/react-query";
import type { ComponentType } from "react";
import { figures } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress as ProgressBar } from "@/components/ui/progress";
import { Trophy, BookOpen, Target, Flame, CheckCircle, Clock, Crown, Star, Award, Medal, GraduationCap, Brain, Sparkles, Swords } from "lucide-react";
import type { UserProgress, QuizResult, Badge, UserBadge, UserDailyActivity } from "@shared/schema";
import SocialShare from "@/components/SocialShare";

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  BookOpen, Trophy, Target, Flame, CheckCircle, Clock, Crown, Star, Award, Medal, GraduationCap, Brain, Sparkles, Swords
};

interface LeaderboardData {
  leaderboard: Array<{ rank: number; username: string; score: number; userId: string }>;
  userRank: { rank: number; score: number } | null;
}

export default function Progress() {
  const { data: progressData, isLoading: progressLoading } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress"],
  });

  const { data: quizResults, isLoading: quizLoading } = useQuery<QuizResult[]>({
    queryKey: ["/api/quiz-results"],
  });

  const { data: leaderboardData } = useQuery<LeaderboardData>({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      const res = await fetch("/api/leaderboard", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch leaderboard");
      return res.json();
    },
  });

  const { data: allBadges } = useQuery<Badge[]>({
    queryKey: ["/api/badges"],
  });

  const { data: userBadgesData } = useQuery<(UserBadge & { badge: Badge })[]>({
    queryKey: ["/api/badges/user"],
  });

  const { data: streakData } = useQuery<{ currentStreak: number; longestStreak: number }>({
    queryKey: ["/api/streak"],
  });

  if (progressLoading || quizLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const totalFigures = figures.length;
  const figuresEncountered = progressData?.length || 0;
  const figuresMastered = progressData?.filter(p => p.timesCorrect >= 3).length || 0;
  const totalQuizzes = quizResults?.length || 0;
  const totalCorrect = progressData?.reduce((sum, p) => sum + p.timesCorrect, 0) || 0;
  const totalAttempts = progressData?.reduce((sum, p) => sum + p.timesEncountered, 0) || 0;
  const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const dueForReview = progressData?.filter(p => {
    const nextReview = new Date(p.nextReviewDate || 0);
    return nextReview <= new Date();
  }).length || 0;

  const recentQuizzes = quizResults?.slice(0, 5) || [];
  const avgScore = totalQuizzes > 0 
    ? Math.round((quizResults?.reduce((sum, q) => sum + (q.score / q.questionCount) * 100, 0) || 0) / totalQuizzes)
    : 0;

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="border-b border-stone-300 pb-6 flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-serif font-bold text-primary mb-2">Your Progress</h1>
          <p className="text-muted-foreground font-serif">Track your journey through the Garden of Eloquence</p>
        </div>
        <SocialShare 
          title="My Learning Progress - Garden of Eloquence"
          text={`I've mastered ${figuresMastered} of ${totalFigures} rhetorical figures with ${accuracy}% accuracy! Join me in learning the art of eloquence.`}
          hashtags={["GardenOfEloquence", "Rhetoric", "Learning"]}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-emerald-700 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Figures Explored
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-800">{figuresEncountered}</div>
            <p className="text-xs text-emerald-600">of {totalFigures} total</p>
            <ProgressBar value={(figuresEncountered / totalFigures) * 100} className="mt-2 h-2" />
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-amber-700 flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Figures Mastered
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-800">{figuresMastered}</div>
            <p className="text-xs text-amber-600">3+ correct answers</p>
            <ProgressBar value={(figuresMastered / totalFigures) * 100} className="mt-2 h-2" />
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-700 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-800">{accuracy}%</div>
            <p className="text-xs text-blue-600">{totalCorrect} of {totalAttempts} correct</p>
            <ProgressBar value={accuracy} className="mt-2 h-2" />
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-700 flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              Quizzes Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-800">{totalQuizzes}</div>
            <p className="text-xs text-purple-600">Avg score: {avgScore}%</p>
          </CardContent>
        </Card>
      </div>

      {/* Streak Card */}
      <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
        <CardHeader className="pb-2">
          <CardTitle className="font-serif flex items-center gap-2 text-orange-800">
            <Flame className="w-5 h-5 text-orange-500" />
            Daily Streak
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">{streakData?.currentStreak || 0}</span>
              </div>
              <div>
                <p className="text-sm text-orange-600">Current Streak</p>
                <p className="text-xs text-orange-500">
                  {(streakData?.currentStreak || 0) > 0 
                    ? "Keep it going!" 
                    : "Complete a quiz or review flashcards"}
                </p>
              </div>
            </div>
            <div className="border-l border-orange-200 pl-8">
              <p className="text-2xl font-bold text-orange-800">{streakData?.longestStreak || 0}</p>
              <p className="text-sm text-orange-600">Longest Streak</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {leaderboardData?.userRank && (
        <Card className="bg-gradient-to-br from-yellow-50 to-amber-50 border-amber-200">
          <CardHeader className="pb-2">
            <CardTitle className="font-serif flex items-center gap-2 text-amber-800">
              <Crown className="w-5 h-5 text-amber-500" />
              Your Leaderboard Rank
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center border-2 border-amber-300">
                  <span className="text-xl font-bold text-amber-700">#{leaderboardData.userRank.rank}</span>
                </div>
                <div>
                  <p className="text-3xl font-serif font-bold text-amber-800">
                    {leaderboardData.userRank.score.toLocaleString()}
                  </p>
                  <p className="text-sm text-amber-600">total points earned</p>
                </div>
              </div>
              <a href="/" className="px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition-colors font-serif text-sm">
                View Full Leaderboard
              </a>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Badges Section */}
      {allBadges && allBadges.length > 0 && (
        <Card className="border-amber-200">
          <CardHeader>
            <CardTitle className="font-serif flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              Achievement Badges
              <span className="ml-auto text-sm font-normal text-stone-500">
                {userBadgesData?.length || 0} / {allBadges.length} earned
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-4">
              {allBadges.map((badge) => {
                const earned = userBadgesData?.find(ub => ub.badgeId === badge.id);
                const IconComponent = iconMap[badge.icon] || Award;
                
                return (
                  <div
                    key={badge.id}
                    className={`flex flex-col items-center text-center group cursor-pointer transition-transform hover:scale-105`}
                    title={`${badge.name}: ${badge.description}`}
                    data-testid={`badge-${badge.id}`}
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md ${
                        earned
                          ? badge.color
                          : "bg-stone-200"
                      }`}
                    >
                      <IconComponent
                        className={`w-6 h-6 ${earned ? "text-white" : "text-stone-400"}`}
                      />
                    </div>
                    <span
                      className={`text-xs font-serif mt-1.5 leading-tight ${
                        earned ? "text-stone-700 font-medium" : "text-stone-400"
                      }`}
                    >
                      {badge.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-serif flex items-center gap-2">
              <Clock className="w-5 h-5 text-orange-500" />
              Due for Review
            </CardTitle>
          </CardHeader>
          <CardContent>
            {dueForReview > 0 ? (
              <div className="text-center py-4">
                <div className="text-4xl font-bold text-orange-600 mb-2">{dueForReview}</div>
                <p className="text-muted-foreground font-serif">figures ready for review</p>
                <a href="/flashcards" className="inline-block mt-4 px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors font-serif">
                  Start Review Session
                </a>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground font-serif">
                <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-500" />
                All caught up! No figures due for review.
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-serif flex items-center gap-2">
              <Flame className="w-5 h-5 text-red-500" />
              Recent Quizzes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentQuizzes.length > 0 ? (
              <div className="space-y-3">
                {recentQuizzes.map((quiz) => (
                  <div key={quiz.id} className="flex items-center justify-between p-3 bg-stone-50 rounded-lg">
                    <div>
                      <div className="font-medium text-sm">{quiz.difficulty} - {quiz.gameMode}</div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(quiz.completedAt || 0).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{quiz.score}/{quiz.questionCount}</div>
                      <div className="text-xs text-muted-foreground">
                        {Math.round((quiz.score / quiz.questionCount) * 100)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground font-serif italic">
                No quizzes completed yet. Start learning!
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
