import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Trophy, Users, Scroll, GraduationCap, PenTool, Briefcase, Brain, Heart, Target, UserCircle, ArrowRight, Sparkles } from "lucide-react";
import FigureOfTheDay from "@/components/FigureOfTheDay";
import Leaderboard from "@/components/Leaderboard";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";

export default function Landing() {
  const { user, enterGuestMode } = useAuth();

  const handleGuestMode = () => {
    enterGuestMode();
    window.location.href = "/garden";
  };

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-12">
          <Card className="bg-card/50 backdrop-blur border-stone-300">
            <CardHeader>
              <BookOpen className="w-10 h-10 mx-auto text-primary mb-2" />
              <CardTitle className="font-serif">190+ Figures</CardTitle>
              <CardDescription className="font-serif">
                Comprehensive coverage from Henry Peacham's "Garden of Eloquence"
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-stone-300">
            <CardHeader>
              <Sparkles className="w-10 h-10 mx-auto text-amber-500 mb-2" />
              <CardTitle className="font-serif">Diverse Examples</CardTitle>
              <CardDescription className="font-serif">
                From Shakespeare to Star Wars, politics to pop culture—something for everyone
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
          {user ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/garden">
                <Button size="lg" className="text-xl px-10 py-6 font-serif bg-primary hover:bg-primary/90" data-testid="button-continue">
                  <Scroll className="w-5 h-5 mr-2" />
                  Continue to the Garden
                </Button>
              </a>
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/login" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto min-w-[220px] text-xl px-10 py-6 font-serif bg-primary hover:bg-primary/90" data-testid="button-login">
                    <Scroll className="w-5 h-5 mr-2" />
                    Begin Your Study
                  </Button>
                </a>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="w-full sm:w-auto min-w-[220px] text-xl px-10 py-6 font-serif border-primary/50 hover:bg-primary/10"
                  onClick={handleGuestMode}
                  data-testid="button-guest"
                >
                  <UserCircle className="w-5 h-5 mr-2" />
                  Try as Guest
                </Button>
              </div>
              <p className="text-sm text-muted-foreground font-serif">
                Sign in to save progress across devices, or try as guest to explore freely
              </p>
            </>
          )}
        </div>

        <div className="mt-16 p-6 bg-paper/60 border border-stone-300 rounded-lg max-w-2xl mx-auto">
          <blockquote className="text-lg font-serif italic text-stone-700">
            "Eloquence is the power to translate a truth into language perfectly intelligible to the person to whom you speak."
          </blockquote>
          <p className="text-sm text-muted-foreground mt-2 font-serif">— Ralph Waldo Emerson</p>
        </div>

        <div className="mt-12 w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <FigureOfTheDay />
          <Leaderboard />
        </div>

        <div className="mt-16 w-full max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            Who Benefits from Rhetorical Mastery?
          </h2>
          <p className="text-lg text-muted-foreground font-serif mb-8 max-w-3xl mx-auto">
            The art of eloquent expression enriches communication across every field and endeavour.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            <Card className="bg-card/50 backdrop-blur border-stone-300 text-center py-4">
              <GraduationCap className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="font-serif text-sm">Teachers & Educators</p>
            </Card>
            <Card className="bg-card/50 backdrop-blur border-stone-300 text-center py-4">
              <PenTool className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="font-serif text-sm">Writers & Creatives</p>
            </Card>
            <Card className="bg-card/50 backdrop-blur border-stone-300 text-center py-4">
              <Briefcase className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="font-serif text-sm">Business Professionals</p>
            </Card>
            <Card className="bg-card/50 backdrop-blur border-stone-300 text-center py-4">
              <Brain className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="font-serif text-sm">Therapists & Practitioners</p>
            </Card>
            <Card className="bg-card/50 backdrop-blur border-stone-300 text-center py-4">
              <Heart className="w-8 h-8 mx-auto text-rose-600 mb-2" />
              <p className="font-serif text-sm">Seniors & Lifelong Learners</p>
            </Card>
            <Card className="bg-card/50 backdrop-blur border-stone-300 text-center py-4">
              <Target className="w-8 h-8 mx-auto text-sky-600 mb-2" />
              <p className="font-serif text-sm">Critical Thinkers</p>
            </Card>
          </div>

          <Link href="/who-benefits" className="inline-flex items-center text-primary hover:underline font-serif font-medium" data-testid="link-who-benefits">
            Learn more about who benefits <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="mt-16 w-full max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-primary/5 via-amber-50 to-primary/5 border-primary/20" data-testid="card-why-rhetoric-teaser">
            <CardContent className="py-8 px-8 text-center">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-4">
                Reclaim the Lost Art of Eloquence
              </h2>
              <p className="font-serif text-stone-700 max-w-2xl mx-auto mb-6">
                Shakespeare spent 12 hours daily mastering rhetorical figures. Modern neuroscience reveals these aren't mere decoration—they're 
                fundamental cognitive tools that rewire your brain for creativity. Discover why this lost tradition matters more than ever.
              </p>
              <Link href="/why-rhetoric">
                <Button variant="outline" className="font-serif border-primary/50 hover:bg-primary/10" data-testid="button-why-rhetoric">
                  Discover why rhetoric matters <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
