import { Card, CardContent } from "@/components/ui/card";
import { Flame, Check, X } from "lucide-react";

export default function StreakPreview() {
  const currentStreak = 7;
  const longestStreak = 12;
  
  const weekDays = [
    { day: "Mon", completed: true },
    { day: "Tue", completed: true },
    { day: "Wed", completed: true },
    { day: "Thu", completed: true },
    { day: "Fri", completed: true },
    { day: "Sat", completed: true },
    { day: "Sun", completed: true, isToday: true },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-paper p-6">
      <div className="max-w-md mx-auto space-y-6">
        <h1 className="text-2xl font-serif font-bold text-primary text-center mb-8">
          Daily Streak Preview
        </h1>

        <Card className="bg-gradient-to-br from-orange-50 to-amber-100 border-orange-200 shadow-lg">
          <CardContent className="pt-6 text-center">
            <div className="relative inline-block">
              <Flame className="w-20 h-20 text-orange-500 animate-pulse" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-white drop-shadow-lg mt-2">
                  {currentStreak}
                </span>
              </div>
            </div>
            <h2 className="text-3xl font-serif font-bold text-orange-700 mt-2">
              {currentStreak} Day Streak! 🔥
            </h2>
            <p className="text-orange-600 font-serif mt-1">
              Keep it going! Play today to continue.
            </p>
          </CardContent>
        </Card>

        <Card className="border-amber-200">
          <CardContent className="pt-6">
            <h3 className="font-serif font-semibold text-stone-700 mb-4 text-center">
              This Week
            </h3>
            <div className="flex justify-between">
              {weekDays.map((day, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <span className="text-xs text-stone-500 font-serif">{day.day}</span>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      day.completed
                        ? day.isToday
                          ? "bg-orange-500 ring-2 ring-orange-300 ring-offset-2"
                          : "bg-green-500"
                        : "bg-stone-200"
                    }`}
                  >
                    {day.completed ? (
                      <Check className="w-5 h-5 text-white" />
                    ) : (
                      <X className="w-5 h-5 text-stone-400" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-200">
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-3xl font-bold text-primary">{currentStreak}</p>
                <p className="text-sm text-stone-500 font-serif">Current Streak</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-amber-600">{longestStreak}</p>
                <p className="text-sm text-stone-500 font-serif">Longest Streak</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
          <CardContent className="pt-6">
            <h3 className="font-serif font-semibold text-stone-700 mb-3">
              Streak Milestones
            </h3>
            <div className="space-y-2">
              {[
                { days: 3, reward: "Bronze Flame Badge", achieved: true },
                { days: 7, reward: "Silver Flame Badge", achieved: true },
                { days: 14, reward: "Gold Flame Badge", achieved: false },
                { days: 30, reward: "Master Scholar Title", achieved: false },
              ].map((milestone, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between p-2 rounded ${
                    milestone.achieved ? "bg-green-50" : "bg-stone-50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Flame
                      className={`w-4 h-4 ${
                        milestone.achieved ? "text-orange-500" : "text-stone-300"
                      }`}
                    />
                    <span className="font-serif text-sm">{milestone.days} days</span>
                  </div>
                  <span
                    className={`text-sm font-serif ${
                      milestone.achieved ? "text-green-600" : "text-stone-400"
                    }`}
                  >
                    {milestone.reward}
                  </span>
                </div>
              ))}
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
