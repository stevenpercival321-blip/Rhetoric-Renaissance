import { figures, categories } from "@/lib/data";
import { Link } from "wouter";
import { BookOpen, Feather, Scale, Heart, Users, ChevronRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useAuth } from "@/hooks/useAuth";

const categoryIcons: Record<string, React.ReactNode> = {
  Grammar: <BookOpen className="w-4 h-4" />,
  Rhetoric: <Feather className="w-4 h-4" />,
  Logos: <Scale className="w-4 h-4" />,
  Pathos: <Heart className="w-4 h-4" />,
  Ethos: <Users className="w-4 h-4" />,
};

export default function Figures() {
  const { isAuthenticated, isGuest, isPremium } = useAuth();
  
  useSEO({
    title: `List of ${figures.length} Rhetorical Devices with Examples - GCSE English Revision`,
    description: "Complete list of rhetorical devices and language techniques for GCSE and A-Level English. Definitions, examples, and how to identify them in unseen texts.",
    canonicalUrl: "https://www.witandword.co.uk/figures",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      "name": `${figures.length} Rhetorical Devices and Language Techniques with Examples`,
      "description": `${figures.length} rhetorical devices and language techniques with definitions and literary examples for GCSE and A-Level English`,
      "url": "https://www.witandword.co.uk/figures",
      "hasDefinedTerm": figures.slice(0, 50).map(f => ({
        "@type": "DefinedTerm",
        "name": f.name,
        "description": f.definition.slice(0, 100),
        "url": `https://www.witandword.co.uk/figure/${f.id}`
      }))
    },
  });

  const figuresByCategory = categories.slice(1).map(category => ({
    category,
    figures: figures.filter(f => f.category === category)
  }));

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <header className="readable-box text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">
          {figures.length} Rhetorical Devices and Language Techniques with Examples
        </h1>
        <p className="text-lg text-stone-700 font-serif max-w-3xl mx-auto">
          Browse clear definitions and literary examples for the rhetorical devices, figures of
          speech, and persuasive language techniques used in GCSE and A-Level English.
        </p>
        <p className="text-base text-stone-600 font-serif max-w-3xl mx-auto">
          The collection is based on Henry Peacham's <em>Garden of Eloquence</em> (1577), a
          Renaissance guide to techniques used by Shakespeare, Marlowe, and other major writers.
        </p>
        <p className="text-sm text-stone-600 font-serif">
          {figures.length} figures of speech • 5 categories • Examples from Shakespeare & Classical Literature
        </p>
      </header>

      <section className="readable-box space-y-4" aria-labelledby="popular-techniques">
        <h2 id="popular-techniques" className="text-xl font-serif font-bold text-primary">
          Popular GCSE Language Techniques
        </h2>
        <div className="flex flex-wrap gap-3 font-serif">
          <Link href="/blog/what-is-a-semantic-field-definition-examples-gcse" className="text-primary underline underline-offset-4">
            Semantic fields
          </Link>
          <Link href="/figure/metaphor" className="text-primary underline underline-offset-4">Metaphor</Link>
          <Link href="/figure/simile" className="text-primary underline underline-offset-4">Simile</Link>
          <Link href="/figure/anaphora" className="text-primary underline underline-offset-4">Anaphora</Link>
          <Link href="/figure/antithesis" className="text-primary underline underline-offset-4">Antithesis</Link>
        </div>
      </section>

      <nav className="readable-box">
        <h2 className="text-xl font-serif font-bold text-primary mb-4">Categories</h2>
        <ul className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {figuresByCategory.map(({ category, figures: catFigures }) => (
            <li key={category}>
              <a 
                href={`#${category.toLowerCase()}`}
                className="flex items-center gap-2 text-stone-700 hover:text-primary transition-colors font-serif"
              >
                {categoryIcons[category]}
                <span>{category}</span>
                <span className="text-xs text-muted-foreground">({catFigures.length})</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="readable-box space-y-4">
        <h2 className="text-2xl font-serif font-bold text-primary">What Are Rhetorical Figures?</h2>
        <div className="prose prose-stone max-w-none font-serif text-stone-800">
          <p>
            Rhetorical figures, also known as figures of speech or schemes, are deliberate 
            departures from ordinary language use designed to create emphasis, clarity, or 
            emotional impact. Renaissance writers mastered these techniques to persuade, 
            delight, and move their audiences.
          </p>
          <p>
            Henry Peacham's "The Garden of Eloquence" (1577) catalogued these devices into 
            categories based on their function: <strong>Grammar</strong> (word-level changes), 
            <strong>Rhetoric</strong> (arrangement and style), <strong>Logos</strong> (reasoning patterns), 
            <strong>Pathos</strong> (emotional appeals), and <strong>Ethos</strong> (credibility and character).
          </p>
        </div>
      </section>

      {figuresByCategory.map(({ category, figures: catFigures }) => (
        <section key={category} id={category.toLowerCase()} className="scroll-mt-8">
          <div className="flex items-center gap-3 mb-6 border-b border-stone-300 pb-4">
            <span className="p-2 bg-primary/10 rounded-lg text-primary">
              {categoryIcons[category]}
            </span>
            <div>
              <h2 className="text-2xl font-serif font-bold text-primary">{category}</h2>
              <p className="text-sm text-muted-foreground font-serif">{catFigures.length} figures</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {catFigures.map(figure => (
              <Link 
                key={figure.id} 
                href={`/figure/${figure.id}`}
                className="group block"
              >
                <article 
                  className="p-4 border border-stone-200 rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all"
                  data-testid={`figure-link-${figure.id}`}
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h3 className="text-lg font-serif font-semibold text-primary group-hover:underline">
                        {figure.name}
                      </h3>
                      <p className="text-xs text-muted-foreground font-serif italic">
                        ({figure.pronunciation})
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                      {figure.examLevel && (
                        <span className={`text-xs px-2 py-0.5 rounded font-serif ${
                          figure.examLevel === "GCSE Core" ? "bg-green-100 text-green-700 border border-green-200" :
                          figure.examLevel === "GCSE Higher" ? "bg-blue-100 text-blue-700 border border-blue-200" :
                          figure.examLevel === "A-Level" ? "bg-purple-100 text-purple-700 border border-purple-200" :
                          "bg-stone-100 text-stone-600 border border-stone-200"
                        }`}>
                          {figure.examLevel}
                        </span>
                      )}
                      <span className={`text-xs px-2 py-0.5 rounded font-mono ${
                        figure.difficulty === "Apprentice" ? "bg-emerald-100 text-emerald-700" :
                        figure.difficulty === "Scholar" ? "bg-blue-100 text-blue-700" :
                        "bg-amber-100 text-amber-700"
                      }`}>
                        {figure.difficulty}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-stone-600 font-serif mt-2 line-clamp-2">
                    {figure.definition}
                  </p>
                  <p className="text-xs text-muted-foreground font-serif mt-2 italic line-clamp-1">
                    "{figure.example}"
                  </p>
                  <div className="flex items-center gap-1 text-xs text-primary mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Learn more</span>
                    <ChevronRight className="w-3 h-3" />
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <footer className="text-center py-8 border-t border-stone-300 space-y-4">
        <h2 className="text-xl font-serif font-bold text-primary">Master These Figures</h2>
        <p className="text-muted-foreground font-serif max-w-2xl mx-auto">
          {isAuthenticated || isGuest 
            ? "Ready to test your knowledge? Challenge yourself with a quiz."
            : "Ready to learn these rhetorical devices? Sign up for free to access flashcards, quizzes, and track your progress as you master the art of eloquence."
          }
        </p>
        {isAuthenticated || isGuest ? (
          <Link href="/quiz">
            <button className="mt-4 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-serif hover:bg-primary/90 transition-colors">
              Start Quiz
            </button>
          </Link>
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
