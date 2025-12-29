import { Card, CardContent } from "@/components/ui/card";
import { Flame, BookOpen, Trophy, Star, Crown, Zap, Target, Award, Medal, Sparkles, GraduationCap, Brain } from "lucide-react";

export default function BadgesPreview() {
  const earnedBadges = [
    { id: 1, name: "First Steps", description: "Complete your first quiz", icon: BookOpen, color: "bg-green-500", earned: true },
    { id: 2, name: "Bronze Flame", description: "3 day streak", icon: Flame, color: "bg-orange-400", earned: true },
    { id: 3, name: "Silver Flame", description: "7 day streak", icon: Flame, color: "bg-gray-400", earned: true },
    { id: 4, name: "Perfect Score", description: "100% on any quiz", icon: Star, color: "bg-yellow-500", earned: true },
    { id: 5, name: "Apprentice", description: "Master 10 figures", icon: GraduationCap, color: "bg-blue-500", earned: true },
  ];

  const lockedBadges = [
    { id: 6, name: "Gold Flame", description: "14 day streak", icon: Flame, color: "bg-yellow-500", earned: false, progress: "7/14 days" },
    { id: 7, name: "Scholar", description: "Master 50 figures", icon: Brain, color: "bg-purple-500", earned: false, progress: "23/50 figures" },
    { id: 8, name: "Battle Victor", description: "Win 5 challenges", icon: Trophy, color: "bg-amber-600", earned: false, progress: "2/5 wins" },
    { id: 9, name: "Speed Demon", description: "Complete quiz in under 60 seconds", icon: Zap, color: "bg-red-500", earned: false },
    { id: 10, name: "Sharpshooter", description: "5 perfect scores in a row", icon: Target, color: "bg-emerald-500", earned: false, progress: "2/5" },
    { id: 11, name: "Master Rhetorician", description: "Master all 190+ figures", icon: Crown, color: "bg-gradient-to-r from-purple-500 to-pink-500", earned: false, progress: "23/190" },
    { id: 12, name: "Platinum Flame", description: "30 day streak", icon: Flame, color: "bg-cyan-400", earned: false },
    { id: 13, name: "Century Club", description: "Complete 100 quizzes", icon: Medal, color: "bg-rose-500", earned: false, progress: "34/100" },
    { id: 14, name: "Devoted Scholar", description: "Play for 30 days total", icon: Award, color: "bg-indigo-500", earned: false, progress: "12/30 days" },
    { id: 15, name: "Contributor", description: "Have a quote suggestion approved", icon: Sparkles, color: "bg-teal-500", earned: false },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-paper p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-serif font-bold text-primary text-center mb-2">
          Achievement Badges Preview
        </h1>
        <p className="text-center text-stone-500 font-serif text-sm mb-8">
          Collect badges as you master the art of eloquence
        </p>

        <Card className="border-amber-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif font-semibold text-stone-700">
                Earned Badges
              </h2>
              <span className="text-sm text-stone-500 font-serif">
                {earnedBadges.length} / {earnedBadges.length + lockedBadges.length}
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
              {earnedBadges.map((badge) => (
                <div key={badge.id} className="flex flex-col items-center text-center group cursor-pointer">
                  <div className={`w-14 h-14 rounded-full ${badge.color} flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110`}>
                    <badge.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-xs font-serif mt-2 text-stone-700 font-medium">
                    {badge.name}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-stone-200 bg-stone-50/50">
          <CardContent className="pt-6">
            <h2 className="font-serif font-semibold text-stone-500 mb-4">
              Locked Badges
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {lockedBadges.map((badge) => (
                <div key={badge.id} className="flex items-center gap-3 p-3 rounded-lg bg-white border border-stone-200">
                  <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center flex-shrink-0">
                    <badge.icon className="w-6 h-6 text-stone-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-serif font-medium text-stone-600 truncate">
                      {badge.name}
                    </p>
                    <p className="text-xs text-stone-400 font-serif truncate">
                      {badge.description}
                    </p>
                    {badge.progress && (
                      <p className="text-xs text-amber-600 font-serif mt-0.5">
                        {badge.progress}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
          <CardContent className="pt-6">
            <h3 className="font-serif font-semibold text-stone-700 mb-3">
              Badge Categories
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="font-serif text-stone-600">Streak Badges (4)</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-600" />
                <span className="font-serif text-stone-600">Challenge Badges (3)</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-blue-500" />
                <span className="font-serif text-stone-600">Progress Badges (4)</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="font-serif text-stone-600">Achievement Badges (4)</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center pt-4 pb-8">
          <p className="text-sm text-stone-500 font-serif italic">
            Preview mockup - not yet implemented
          </p>
        </div>
      </div>
    </div>
  );
}
