import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, PenTool, Briefcase, Brain, Heart, Target, BookOpen, ArrowLeft, Scroll } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";

export default function WhoBenefits() {
  const { user, enterGuestMode } = useAuth();

  const handleGuestMode = () => {
    enterGuestMode();
    window.location.href = "/garden";
  };

  return (
    <div className="min-h-[80vh] px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-flex items-center text-primary hover:underline font-serif mb-8" data-testid="link-back-home">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Who Benefits from Rhetorical Mastery?
          </h1>
          <p className="text-xl text-muted-foreground font-serif max-w-3xl mx-auto">
            The art of eloquent expression enriches communication across every field and endeavour.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-12">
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

          <Card className="bg-card/50 backdrop-blur border-stone-300" data-testid="card-audience-hypnotherapy">
            <CardHeader>
              <Brain className="w-10 h-10 text-primary mb-2" />
              <CardTitle className="font-serif">Hypnotherapists & Practitioners</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="font-serif text-base">
                Following Milton Erickson's legacy, therapeutic practitioners use metaphors, oxymorons, and 
                descriptive language to bypass conscious resistance and facilitate healing. Rhetorical mastery 
                is an essential toolkit for NLP and hypnotherapy.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-rose-50 to-amber-50 border-rose-200" data-testid="card-audience-seniors">
            <CardHeader>
              <Heart className="w-10 h-10 text-rose-600 mb-2" />
              <CardTitle className="font-serif">Seniors & Lifelong Learners</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="font-serif text-base text-stone-700 space-y-3">
                <p>
                  Research from the University of Texas shows that seniors who learn <strong>complex new skills</strong> experience 
                  significant improvements in memory and cognitive function—gains that persist long after training ends.
                </p>
                <p>
                  A study published in <em>Psychological Science</em> found that older adults (ages 60-90) learning challenging 
                  skills showed <strong>wide-range memory improvement</strong> compared to those doing simpler activities like 
                  crossword puzzles. The key: choose activities that are unfamiliar, mentally demanding, and engaging.
                </p>
                <p>
                  Learning rhetorical figures offers the perfect combination—it exercises memory, pattern recognition, 
                  and creative thinking while connecting you to centuries of literary tradition.
                </p>
                <p className="text-sm text-stone-500 italic">
                  (Park et al., "The Impact of Sustained Engagement on Cognitive Function in Older Adults", Psychological Science, 2014; 
                  Harvard Health, 2016)
                </p>
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-sky-50 to-stone-50 border-sky-200" data-testid="card-audience-everyone">
            <CardHeader>
              <Target className="w-10 h-10 text-sky-600 mb-2" />
              <CardTitle className="font-serif">Critical Thinkers & Curious Minds</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="font-serif text-base text-stone-700 space-y-3">
                <p>
                  In an age of misinformation and persuasive media, <strong>understanding rhetorical techniques is a superpower</strong>. 
                  When you can identify how arguments are constructed, you become resistant to manipulation and better 
                  equipped to evaluate claims critically.
                </p>
                <p>
                  Learning rhetorical figures sharpens your ability to:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Spot persuasion tactics in advertising, politics, and media</li>
                  <li>Construct more compelling arguments in everyday life</li>
                  <li>Express complex ideas with clarity and elegance</li>
                  <li>Appreciate literature, speeches, and great writing on a deeper level</li>
                </ul>
                <p>
                  Whether you're simply curious or seeking practical skills, mastering rhetoric enriches 
                  both how you think and how you communicate.
                </p>
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-br from-stone-100 to-amber-50 border-stone-300 max-w-4xl mx-auto mb-12" data-testid="card-students-featured">
          <CardHeader className="text-center">
            <BookOpen className="w-12 h-12 text-primary mx-auto mb-2" />
            <CardTitle className="font-serif text-2xl">Students & Scholars</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <CardDescription className="font-serif text-base text-stone-700">
              Whether you're studying English literature, preparing for debates, or crafting compelling essays, 
              mastery of rhetorical figures gives you a decisive academic advantage. Understanding these devices helps you:
            </CardDescription>
            <ul className="space-y-2 text-stone-700 font-serif text-base list-disc list-inside ml-4">
              <li><strong>Analyse literature deeply</strong> — Identify the techniques Shakespeare, Milton, and other masters used to create emotional impact</li>
              <li><strong>Write persuasively</strong> — Craft essays and arguments that stand out with elegant, memorable phrasing</li>
              <li><strong>Think critically</strong> — Recognise rhetorical strategies in media, politics, and everyday communication</li>
              <li><strong>Excel in exams</strong> — Demonstrate sophisticated understanding of language that impresses examiners</li>
            </ul>
            <CardDescription className="font-serif text-base text-stone-700 pt-2">
              From GCSE and A-Level English to university dissertations, rhetorical knowledge transforms 
              average writing into exceptional work. Our gamified approach makes learning these 190+ figures 
              engaging and memorable—no more dry textbook cramming.
            </CardDescription>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h2 className="text-2xl font-serif font-bold text-primary">
            Ready to Begin?
          </h2>
          {user ? (
            <div className="flex justify-center">
              <a href="/garden">
                <Button size="lg" className="text-lg px-8 py-5 font-serif bg-primary hover:bg-primary/90" data-testid="button-continue">
                  <Scroll className="w-5 h-5 mr-2" />
                  Continue to the Garden
                </Button>
              </a>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/login" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto min-w-[200px] text-lg px-8 py-5 font-serif bg-primary hover:bg-primary/90" data-testid="button-login">
                  <Scroll className="w-5 h-5 mr-2" />
                  Begin Your Study
                </Button>
              </a>
              <Button 
                size="lg" 
                variant="outline"
                className="w-full sm:w-auto min-w-[200px] text-lg px-8 py-5 font-serif border-primary/50 hover:bg-primary/10"
                onClick={handleGuestMode}
                data-testid="button-guest"
              >
                Try as Guest
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
