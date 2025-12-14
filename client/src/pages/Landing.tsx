import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Trophy, Users, Scroll } from "lucide-react";
import FigureOfTheDay from "@/components/FigureOfTheDay";

export default function Landing() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary leading-tight">
            The Garden of Eloquence
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-serif italic max-w-2xl mx-auto">
            Master the rhetorical figures of Tudor England and Renaissance literature through gamified learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
          <Card className="bg-card/50 backdrop-blur border-stone-300">
            <CardHeader>
              <BookOpen className="w-10 h-10 mx-auto text-primary mb-2" />
              <CardTitle className="font-serif">200+ Figures</CardTitle>
              <CardDescription className="font-serif">
                Comprehensive coverage from Henry Peacham's "Garden of Eloquence"
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-stone-300">
            <CardHeader>
              <Trophy className="w-10 h-10 mx-auto text-gold mb-2" />
              <CardTitle className="font-serif">Track Progress</CardTitle>
              <CardDescription className="font-serif">
                Save your quiz results and monitor your mastery over time
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-stone-300">
            <CardHeader>
              <Users className="w-10 h-10 mx-auto text-primary mb-2" />
              <CardTitle className="font-serif">Head-to-Head</CardTitle>
              <CardDescription className="font-serif">
                Challenge rival scholars in rhetorical duels
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="space-y-4">
          <a href="/api/login">
            <Button size="lg" className="text-xl px-12 py-6 font-serif bg-primary hover:bg-primary/90">
              <Scroll className="w-5 h-5 mr-2" />
              Begin Your Study
            </Button>
          </a>
          <p className="text-sm text-muted-foreground font-serif">
            Sign in to save your progress and compete with scholars worldwide
          </p>
        </div>

        <div className="mt-16 p-6 bg-paper/60 border border-stone-300 rounded-lg max-w-2xl mx-auto">
          <blockquote className="text-lg font-serif italic text-stone-700">
            "Eloquence is the power to translate a truth into language perfectly intelligible to the person to whom you speak."
          </blockquote>
          <p className="text-sm text-muted-foreground mt-2 font-serif">— Ralph Waldo Emerson</p>
        </div>

        <div className="mt-12 w-full max-w-2xl mx-auto">
          <FigureOfTheDay />
        </div>
      </div>
    </div>
  );
}
