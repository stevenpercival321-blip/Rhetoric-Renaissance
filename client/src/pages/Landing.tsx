import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Trophy, Users, Scroll, GraduationCap, PenTool, Briefcase, Brain } from "lucide-react";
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

        <div className="mt-20 w-full max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            Who Benefits from Rhetorical Mastery?
          </h2>
          <p className="text-lg text-muted-foreground font-serif mb-10 max-w-3xl mx-auto">
            The art of eloquent expression enriches communication across every field and endeavour.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <Card className="bg-card/50 backdrop-blur border-stone-300" data-testid="card-audience-teachers">
              <CardHeader>
                <GraduationCap className="w-10 h-10 text-primary mb-2" />
                <CardTitle className="font-serif">Teachers & Educators</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-serif text-base">
                  Transform lessons into memorable experiences. Rhetorical devices help educators capture attention, 
                  explain complex concepts through analogy and metaphor, and inspire students with persuasive, 
                  eloquent instruction that resonates long after class ends.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur border-stone-300" data-testid="card-audience-students">
              <CardHeader>
                <BookOpen className="w-10 h-10 text-primary mb-2" />
                <CardTitle className="font-serif">Students & Scholars</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-serif text-base">
                  Excel in essays, debates, and presentations. Understanding rhetorical figures sharpens critical 
                  thinking, improves literary analysis, and equips students with the tools to craft compelling 
                  arguments that stand out in academic writing.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur border-stone-300" data-testid="card-audience-writers">
              <CardHeader>
                <PenTool className="w-10 h-10 text-primary mb-2" />
                <CardTitle className="font-serif">Writers & Creatives</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-serif text-base">
                  Elevate your prose from ordinary to extraordinary. Whether crafting novels, poetry, screenplays, 
                  or speeches, mastery of rhetorical devices enables writers to create rhythm, emphasis, and 
                  emotional resonance that captivates readers.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur border-stone-300" data-testid="card-audience-professionals">
              <CardHeader>
                <Briefcase className="w-10 h-10 text-primary mb-2" />
                <CardTitle className="font-serif">Business Professionals</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-serif text-base">
                  Win pitches, negotiations, and hearts. In boardrooms and beyond, the ability to communicate 
                  persuasively separates good leaders from great ones. Rhetorical mastery helps professionals 
                  inspire teams, close deals, and build influential personal brands.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-16 w-full max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-stone-100 to-amber-50 border-stone-300" data-testid="card-hypnotherapy">
            <CardHeader className="text-center">
              <Brain className="w-12 h-12 text-primary mx-auto mb-2" />
              <CardTitle className="font-serif text-2xl">Hypnotherapists & Healing Practitioners</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <CardDescription className="font-serif text-base text-stone-700">
                The legendary psychiatrist <strong>Milton H. Erickson</strong>, widely regarded as the father of 
                modern hypnotherapy, demonstrated the profound therapeutic power of rhetorical language. His 
                revolutionary approach relied heavily on:
              </CardDescription>
              <ul className="space-y-2 text-stone-700 font-serif text-base list-disc list-inside ml-4">
                <li><strong>Metaphors</strong> — Stories and analogies that bypass conscious resistance and speak directly to the unconscious mind</li>
                <li><strong>Oxymorons</strong> — Paradoxical phrases like "painful comfort" that create cognitive openings for change</li>
                <li><strong>Descriptive language</strong> — Vivid, sensory-rich imagery that guides clients into therapeutic trance states</li>
              </ul>
              <CardDescription className="font-serif text-base text-stone-700 pt-2">
                Erickson's masterful use of these rhetorical devices enabled him to help patients where 
                traditional approaches had failed. For modern hypnotherapists, NLP practitioners, and 
                counsellors, understanding these figures of speech isn't just academic—it's an essential 
                toolkit for facilitating healing and transformation through the artful use of language.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
