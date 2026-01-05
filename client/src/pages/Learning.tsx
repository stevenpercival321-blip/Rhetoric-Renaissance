import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { Brain, Repeat, Trophy, Target, Clock, Sparkles, BookOpen, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";

export default function Learning() {
  const { isAuthenticated, isGuest, isPremium } = useAuth();
  
  useSEO({
    title: "The Science of Learning Rhetoric",
    description: "Discover how gamification and spaced repetition help you master rhetorical figures. Learn the cognitive science behind effective memorization of literary devices.",
    canonicalUrl: "https://www.witandword.co.uk/learning",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "The Science of Learning Rhetoric: Gamification and Spaced Repetition",
      "description": "How modern learning science helps you master rhetorical figures from the Renaissance",
      "url": "https://www.witandword.co.uk/learning",
      "publisher": {
        "@type": "Organization",
        "name": "Wit and Word"
      }
    },
  });

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <header className="readable-box text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">
          The Science of Learning Rhetoric
        </h1>
        <p className="text-lg text-stone-700 font-serif max-w-3xl mx-auto">
          How gamification and spaced repetition transform the way you master 
          rhetorical figures from Tudor England and the Renaissance.
        </p>
      </header>

      <section className="readable-box space-y-6">
        <div className="flex items-center gap-3">
          <span className="p-3 bg-primary/10 rounded-lg text-primary">
            <Brain className="w-6 h-6" />
          </span>
          <h2 className="text-2xl font-serif font-bold text-primary">Why Traditional Memorization Fails</h2>
        </div>
        <div className="prose prose-stone max-w-none font-serif text-stone-800">
          <p>
            For centuries, students have struggled to memorize rhetorical figures through rote 
            repetition. You might recognize a term like <Link href="/figure/alliteration" className="text-primary hover:underline">alliteration</Link> or 
            <Link href="/figure/metaphor" className="text-primary hover:underline"> metaphor</Link>, only 
            to forget it days later. This is because traditional learning methods fight against 
            how your brain naturally works.
          </p>
          <p>
            Cognitive science has revealed that our brains are not designed for passive absorption 
            of information. Instead, memory is strengthened through active retrieval, emotional 
            engagement, and strategic timing of reviews.
          </p>
        </div>
      </section>

      <section className="readable-box space-y-6">
        <div className="flex items-center gap-3">
          <span className="p-3 bg-primary/10 rounded-lg text-primary">
            <Repeat className="w-6 h-6" />
          </span>
          <h2 className="text-2xl font-serif font-bold text-primary">Spaced Repetition: The Memory Algorithm</h2>
        </div>
        <div className="prose prose-stone max-w-none font-serif text-stone-800">
          <p>
            <strong>Spaced repetition</strong> is a learning technique that presents information at 
            strategically increasing intervals. When you first learn a figure like 
            <Link href="/figure/anaphora" className="text-primary hover:underline"> anaphora</Link>, 
            you might review it the next day. If you remember it, the next review might be in 
            three days, then a week, then a month.
          </p>
          <p>
            This approach leverages the <strong>spacing effect</strong>, first identified by 
            psychologist Hermann Ebbinghaus in 1885. His research showed that information is 
            better retained when learning sessions are spaced apart rather than crammed together.
          </p>
        </div>

        <Card className="bg-paper/60 border-stone-300">
          <CardContent className="p-6">
            <h3 className="font-serif font-bold text-primary mb-4">The Forgetting Curve</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div className="space-y-2">
                <Clock className="w-8 h-8 mx-auto text-red-500" />
                <p className="font-serif text-sm"><strong>20 minutes</strong></p>
                <p className="text-xs text-muted-foreground">42% forgotten</p>
              </div>
              <div className="space-y-2">
                <Clock className="w-8 h-8 mx-auto text-orange-500" />
                <p className="font-serif text-sm"><strong>1 hour</strong></p>
                <p className="text-xs text-muted-foreground">56% forgotten</p>
              </div>
              <div className="space-y-2">
                <Clock className="w-8 h-8 mx-auto text-amber-500" />
                <p className="font-serif text-sm"><strong>1 day</strong></p>
                <p className="text-xs text-muted-foreground">67% forgotten</p>
              </div>
              <div className="space-y-2">
                <Clock className="w-8 h-8 mx-auto text-stone-400" />
                <p className="font-serif text-sm"><strong>1 month</strong></p>
                <p className="text-xs text-muted-foreground">79% forgotten</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-serif mt-4 text-center">
              Without review, most information fades rapidly. Spaced repetition interrupts this curve.
            </p>
          </CardContent>
        </Card>

        <div className="prose prose-stone max-w-none font-serif">
          <p>
            Wit and Word uses a spaced repetition algorithm to schedule your reviews. When you 
            mark a figure as "known," it enters your long-term review queue. The more consistently 
            you recall it, the longer the intervals become—eventually stretching to months, 
            cementing the knowledge in your long-term memory.
          </p>
        </div>
      </section>

      <section className="readable-box space-y-6">
        <div className="flex items-center gap-3">
          <span className="p-3 bg-primary/10 rounded-lg text-primary">
            <Trophy className="w-6 h-6" />
          </span>
          <h2 className="text-2xl font-serif font-bold text-primary">Gamification: Making Learning Engaging</h2>
        </div>
        <div className="prose prose-stone max-w-none font-serif text-stone-800">
          <p>
            <strong>Gamification</strong> applies game design elements to educational contexts. 
            Rather than passively reading definitions, you actively engage with rhetorical figures 
            through quizzes, challenges, and progress tracking.
          </p>
          <p>
            This approach works because games trigger the brain's reward system, releasing dopamine 
            when you achieve goals. This neurochemical response creates positive associations with 
            learning, making you want to return and learn more.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-paper/60 border-stone-300">
            <CardContent className="p-6 space-y-3">
              <Target className="w-8 h-8 text-primary" />
              <h3 className="font-serif font-bold text-primary">Goal Setting</h3>
              <p className="text-sm text-muted-foreground font-serif">
                Clear objectives—like mastering all Apprentice-level figures—give you 
                direction and a sense of accomplishment when achieved.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-paper/60 border-stone-300">
            <CardContent className="p-6 space-y-3">
              <Zap className="w-8 h-8 text-primary" />
              <h3 className="font-serif font-bold text-primary">Immediate Feedback</h3>
              <p className="text-sm text-muted-foreground font-serif">
                Knowing instantly whether you identified a figure correctly helps you 
                adjust your understanding and reinforces correct associations.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-paper/60 border-stone-300">
            <CardContent className="p-6 space-y-3">
              <Sparkles className="w-8 h-8 text-primary" />
              <h3 className="font-serif font-bold text-primary">Progress Visualization</h3>
              <p className="text-sm text-muted-foreground font-serif">
                Watching your mastery grow across categories provides motivation 
                and helps you identify areas needing more attention.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-paper/60 border-stone-300">
            <CardContent className="p-6 space-y-3">
              <Trophy className="w-8 h-8 text-primary" />
              <h3 className="font-serif font-bold text-primary">Challenge Modes</h3>
              <p className="text-sm text-muted-foreground font-serif">
                Battle mode and difficulty levels add excitement and push you 
                to perform at your best, deepening memory encoding.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="readable-box space-y-6">
        <div className="flex items-center gap-3">
          <span className="p-3 bg-primary/10 rounded-lg text-primary">
            <BookOpen className="w-6 h-6" />
          </span>
          <h2 className="text-2xl font-serif font-bold text-primary">Active Recall vs. Passive Review</h2>
        </div>
        <div className="prose prose-stone max-w-none font-serif text-stone-800">
          <p>
            One of the most powerful findings in learning science is the <strong>testing effect</strong>. 
            Simply being tested on information—even before you feel ready—dramatically improves retention 
            compared to re-reading or passive review.
          </p>
          <p>
            When you use Wit and Word's flashcards and quizzes, you're not just checking what you know. 
            You're actively strengthening the neural pathways that store that knowledge. Each time you 
            successfully recall that <Link href="/figure/chiasmus" className="text-primary hover:underline">chiasmus</Link> involves 
            reversed grammatical structures, that memory becomes more durable.
          </p>
        </div>
      </section>

      <section className="readable-box space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary">The Wit and Word Approach</h2>
        <div className="prose prose-stone max-w-none font-serif text-stone-800">
          <p>
            Our platform combines these evidence-based techniques:
          </p>
          <ul>
            <li><strong>Spaced repetition scheduling</strong> ensures you review figures at optimal intervals</li>
            <li><strong>Active recall through quizzes</strong> strengthens memory more than passive reading</li>
            <li><strong>Gamification elements</strong> keep you motivated and engaged</li>
            <li><strong>Difficulty progression</strong> from Apprentice to Master builds expertise gradually</li>
            <li><strong>Contextual examples</strong> from Shakespeare and Renaissance literature make figures memorable</li>
          </ul>
          <p>
            The result? Rather than cramming and forgetting, you build lasting knowledge of rhetorical 
            figures that serves you whether you're analyzing literature, crafting persuasive writing, 
            or simply appreciating the art of language.
          </p>
        </div>
      </section>

      <section className="readable-box space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary">Academic References</h2>
        <div className="prose prose-stone prose-sm max-w-none font-serif text-stone-800">
          <p className="text-muted-foreground italic mb-4">
            The learning techniques used in Wit and Word are grounded in peer-reviewed cognitive science research:
          </p>
          <ol className="space-y-3 text-sm text-stone-700">
            <li>
              <strong>Ebbinghaus, H.</strong> (1885). <em>Über das Gedächtnis: Untersuchungen zur experimentellen Psychologie</em>. 
              Leipzig: Duncker & Humblot. — The foundational study on the forgetting curve and spacing effect.
            </li>
            <li>
              <strong>Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D.</strong> (2006). 
              Distributed practice in verbal recall tasks: A review and quantitative synthesis. 
              <em>Psychological Bulletin, 132</em>(3), 354–380. — Meta-analysis confirming spaced repetition benefits.
            </li>
            <li>
              <strong>Roediger, H. L., & Karpicke, J. D.</strong> (2006). 
              Test-enhanced learning: Taking memory tests improves long-term retention. 
              <em>Psychological Science, 17</em>(3), 249–255. — Key study on the testing effect.
            </li>
            <li>
              <strong>Karpicke, J. D., & Roediger, H. L.</strong> (2008). 
              The critical importance of retrieval for learning. 
              <em>Science, 319</em>(5865), 966–968. — Demonstrates retrieval practice outperforms repeated study.
            </li>
            <li>
              <strong>Pimsleur, P.</strong> (1967). 
              A memory schedule. <em>The Modern Language Journal, 51</em>(2), 73–75. 
              — Early application of graduated interval recall to language learning.
            </li>
            <li>
              <strong>Leitner, S.</strong> (1972). 
              <em>So lernt man lernen: Der Weg zum Erfolg</em>. Freiburg: Herder. 
              — Introduced the Leitner system for flashcard-based spaced repetition.
            </li>
            <li>
              <strong>Deterding, S., Dixon, D., Khaled, R., & Nacke, L.</strong> (2011). 
              From game design elements to gamefulness: Defining "gamification." 
              <em>Proceedings of the 15th International Academic MindTrek Conference</em>, 9–15. 
              — Foundational framework for gamification in education.
            </li>
            <li>
              <strong>Hamari, J., Koivisto, J., & Sarsa, H.</strong> (2014). 
              Does gamification work? A literature review of empirical studies on gamification. 
              <em>47th Hawaii International Conference on System Sciences</em>, 3025–3034. 
              — Comprehensive review of gamification effectiveness.
            </li>
          </ol>
        </div>
      </section>

      <footer className="text-center py-8 border-t border-stone-300 space-y-4 bg-paper/40 -mx-4 px-4 rounded-lg">
        <Brain className="w-10 h-10 mx-auto text-primary" />
        <h2 className="text-xl font-serif font-bold text-primary">Start Learning Smarter</h2>
        <p className="text-muted-foreground font-serif max-w-xl mx-auto">
          Experience the power of spaced repetition and gamification. Master rhetorical figures 
          the way your brain was designed to learn.
        </p>
        {isAuthenticated || isGuest ? (
          isPremium ? (
            <Link href="/flashcards">
              <button className="mt-4 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-serif hover:bg-primary/90 transition-colors">
                Practice Flashcards
              </button>
            </Link>
          ) : (
            <Link href="/quiz">
              <button className="mt-4 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-serif hover:bg-primary/90 transition-colors">
                Start Quiz
              </button>
            </Link>
          )
        ) : (
          <a href="/login">
            <button className="mt-4 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-serif hover:bg-primary/90 transition-colors">
              Start Learning Free
            </button>
          </a>
        )}
      </footer>
    </div>
  );
}
