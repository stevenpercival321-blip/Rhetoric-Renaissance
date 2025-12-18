import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Trophy, Users, Scroll, GraduationCap, PenTool, Briefcase, Brain, Sparkles, History, Lightbulb, UserCircle, ArrowRight, Heart, Target } from "lucide-react";
import FigureOfTheDay from "@/components/FigureOfTheDay";
import { useAuth } from "@/hooks/useAuth";
import { Link, useLocation } from "wouter";

export default function Landing() {
  const { enterGuestMode } = useAuth();
  const [, setLocation] = useLocation();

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
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/login">
              <Button size="lg" className="text-xl px-10 py-6 font-serif bg-primary hover:bg-primary/90" data-testid="button-login">
                <Scroll className="w-5 h-5 mr-2" />
                Begin Your Study
              </Button>
            </a>
            <Button 
              size="lg" 
              variant="outline"
              className="text-xl px-10 py-6 font-serif border-primary/50 hover:bg-primary/10"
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
        </div>

        {/* Why Study Rhetoric Section */}
        <div className="mt-20 w-full max-w-5xl mx-auto" data-testid="section-why-study">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            Reclaim the Lost Art of Eloquence
          </h2>
          <p className="text-lg text-muted-foreground font-serif mb-10 max-w-3xl mx-auto">
            For centuries, rhetorical training was the cornerstone of Western education. Here's why it matters more than ever.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mb-12">
            <Card className="bg-gradient-to-br from-amber-50 to-stone-50 border-amber-200" data-testid="card-shakespeare-education">
              <CardHeader>
                <History className="w-10 h-10 text-amber-700 mb-2" />
                <CardTitle className="font-serif text-xl">Shakespeare's Secret Training</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-serif text-base text-stone-700 space-y-3">
                  <p>
                    At Stratford Grammar School, the young Shakespeare spent <strong>12 hours daily, 6 days a week</strong> immersed 
                    in classical texts—Ovid, Cicero, Seneca, Virgil. By age 14, he had accumulated over 10,000 hours of 
                    classical rhetorical training.
                  </p>
                  <p>
                    Tudor grammar schools didn't just teach language—they transmitted the <strong>accumulated wisdom of antiquity</strong>. 
                    Students absorbed Stoic philosophy, Roman ethics, and Greek dramatic structure alongside rhetorical devices.
                  </p>
                  <p className="text-sm text-stone-500 italic">
                    (Baldwin, T.W. "William Shakspere's Small Latine and Lesse Greeke", 1944)
                  </p>
                  <Link href="/history" className="inline-flex items-center text-primary hover:underline font-medium mt-2">
                    Explore the full history of rhetoric <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-stone-50 to-amber-50 border-stone-200" data-testid="card-brain-benefits">
              <CardHeader>
                <Sparkles className="w-10 h-10 text-primary mb-2" />
                <CardTitle className="font-serif text-xl">Rewire Your Brain for Creativity</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-serif text-base text-stone-700 space-y-3">
                  <p>
                    Modern neuroscience reveals that rhetorical figures aren't mere decoration—they're <strong>fundamental 
                    cognitive tools</strong>. Metaphor and analogy create new neural pathways, enabling cross-domain thinking 
                    that sparks innovation.
                  </p>
                  <p>
                    Research shows training in figurative thinking improves <strong>divergent thinking scores by 35-65%</strong> and 
                    increases gray matter in the prefrontal cortex—the seat of creativity and complex cognition.
                  </p>
                  <p className="text-sm text-stone-500 italic">
                    (Lakoff & Johnson, "Metaphors We Live By"; PMC Creativity Training Study, 2016)
                  </p>
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200" data-testid="card-lost-education">
              <CardHeader>
                <Lightbulb className="w-10 h-10 text-orange-600 mb-2" />
                <CardTitle className="font-serif text-xl">What Modern Schools Forgot</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-serif text-base text-stone-700 space-y-3">
                  <p>
                    The Industrial Revolution replaced classical education with vocational training. 
                    Standardised testing reduced learning to quantifiable outcomes, and rhetoric was dismissed as "impractical."
                  </p>
                  <p>
                    Today, despite thriving graduate rhetoric programmes, <strong>undergraduate students receive minimal rhetorical 
                    education</strong>. The very skills that built Western civilisation's greatest minds have been largely abandoned.
                  </p>
                  <p className="text-sm text-stone-500 italic">
                    (Fleming, 1998; Miller Survey of 100 Universities, 2004)
                  </p>
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-r from-primary/5 via-amber-50 to-primary/5 border-primary/20 max-w-4xl mx-auto" data-testid="card-daily-practice">
            <CardContent className="py-8 px-8">
              <h3 className="text-2xl font-serif font-bold text-primary text-center mb-6">
                The Power of Daily Practice
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <p className="font-serif text-stone-700">
                    Just as musicians practise scales and athletes drill fundamentals, <strong>daily engagement with 
                    rhetorical figures builds cognitive flexibility</strong>. Each device represents a different way 
                    of seeing—antithesis teaches you to hold opposing ideas simultaneously; metaphor trains you 
                    to find hidden connections.
                  </p>
                  <p className="font-serif text-stone-700">
                    A 2024 study in <em>Nature Communications</em> found that regular creative practice correlates with 
                    younger brain age and strengthened frontoparietal communication networks—the same regions 
                    activated when solving novel problems.
                  </p>
                </div>
                <div className="space-y-4">
                  <p className="font-serif text-stone-700">
                    When you study a figure like <strong>chiasmus</strong> ("Ask not what your country can do for you..."), 
                    you're not just memorising a pattern—you're internalising a cognitive template that influences 
                    how you structure arguments, perceive relationships, and generate ideas.
                  </p>
                  <p className="font-serif text-stone-700">
                    By reclaiming this lost tradition, you join a lineage that includes Shakespeare, Milton, 
                    Cicero, and countless orators who shaped history with their words. <strong>The tools they 
                    mastered are still available to you.</strong>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 w-full max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-stone-100 to-amber-50 border-stone-300" data-testid="card-students-featured">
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
                average writing into exceptional work. Our gamified approach makes learning these 200+ figures 
                engaging and memorable—no more dry textbook cramming.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
