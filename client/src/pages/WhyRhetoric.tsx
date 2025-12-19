import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { History, Sparkles, Lightbulb, ArrowLeft, Scroll } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";

export default function WhyRhetoric() {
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
            Reclaim the Lost Art of Eloquence
          </h1>
          <p className="text-xl text-muted-foreground font-serif max-w-3xl mx-auto">
            For centuries, rhetorical training was the cornerstone of Western education. Here's why it matters more than ever.
          </p>
        </div>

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
                  Explore the full history of rhetoric →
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

        <Card className="bg-gradient-to-r from-primary/5 via-amber-50 to-primary/5 border-primary/20 max-w-4xl mx-auto mb-12" data-testid="card-daily-practice">
          <CardContent className="py-8 px-8">
            <h2 className="text-2xl font-serif font-bold text-primary text-center mb-6">
              The Power of Daily Practice
            </h2>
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
