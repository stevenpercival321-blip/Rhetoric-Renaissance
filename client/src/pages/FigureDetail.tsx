import { figures } from "@/lib/data";
import { Link, useParams } from "wouter";
import { BookOpen, Feather, Scale, Heart, Users, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Quote, Scroll, Library } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useSEO } from "@/hooks/useSEO";
import ReportFigure from "@/components/ReportFigure";
import SuggestQuote from "@/components/SuggestQuote";
import { useAuth } from "@/hooks/useAuth";

const categoryIcons: Record<string, React.ReactNode> = {
  Grammar: <BookOpen className="w-5 h-5" />,
  Rhetoric: <Feather className="w-5 h-5" />,
  Logos: <Scale className="w-5 h-5" />,
  Pathos: <Heart className="w-5 h-5" />,
  Ethos: <Users className="w-5 h-5" />,
};

function splitDefinition(definition: string): { modern: string; peacham: string | null } {
  const peachamPatterns = [
    /\.\s*(Peacham\s)/i,
    /\.\s*(Henry Peacham\s)/i,
  ];
  
  for (const pattern of peachamPatterns) {
    const match = definition.match(pattern);
    if (match && match.index !== undefined) {
      const splitPoint = match.index + 1;
      return {
        modern: definition.slice(0, splitPoint).trim(),
        peacham: definition.slice(splitPoint).trim()
      };
    }
  }
  
  return { modern: definition, peacham: null };
}

export default function FigureDetail() {
  const { id } = useParams<{ id: string }>();
  const figure = figures.find(f => f.id === id);
  const { isAuthenticated, isGuest, isPremium } = useAuth();
  
  const currentIndex = figures.findIndex(f => f.id === id);
  const prevFigure = currentIndex > 0 ? figures[currentIndex - 1] : null;
  const nextFigure = currentIndex < figures.length - 1 ? figures[currentIndex + 1] : null;

  const seoTitle = figure 
    ? figure.alsoKnownAs 
      ? `${figure.name} (${figure.alsoKnownAs}) - Rhetorical Figure`
      : `${figure.name} - Rhetorical Figure`
    : "Figure Not Found";
  
  const seoDescription = figure 
    ? figure.alsoKnownAs
      ? `${figure.name} (${figure.alsoKnownAs}) is a rhetorical device: ${figure.definition.slice(0, 100)}${figure.definition.length > 100 ? '...' : ''}`
      : `${figure.name} is a rhetorical device: ${figure.definition.slice(0, 120)}${figure.definition.length > 120 ? '...' : ''}`
    : "The requested rhetorical figure was not found.";

  useSEO({
    title: seoTitle,
    description: seoDescription,
    canonicalUrl: figure ? `https://www.witandword.co.uk/figure/${figure.id}` : undefined,
    ogType: "article",
    structuredData: figure ? {
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      "name": figure.name,
      "description": figure.definition,
      ...(figure.alsoKnownAs && { "alternateName": figure.alsoKnownAs }),
      "inDefinedTermSet": {
        "@type": "DefinedTermSet",
        "name": "The Garden of Eloquence",
        "description": "Henry Peacham's catalogue of rhetorical figures (1577)"
      },
      "termCode": figure.id,
      "url": `https://www.witandword.co.uk/figure/${figure.id}`
    } : undefined,
  });

  if (!figure) {
    return (
      <div className="max-w-3xl mx-auto text-center py-20 space-y-4">
        <h1 className="text-3xl font-serif font-bold text-primary">Figure Not Found</h1>
        <p className="text-muted-foreground font-serif">
          The rhetorical figure you're looking for doesn't exist.
        </p>
        <Link href="/figures">
          <button className="mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-lg font-serif">
            Browse All Figures
          </button>
        </Link>
      </div>
    );
  }

  const relatedFigures = figures
    .filter(f => f.category === figure.category && f.id !== figure.id)
    .slice(0, 4);

  return (
    <article className="max-w-4xl mx-auto space-y-8">
      <nav className="flex items-center justify-between text-sm text-muted-foreground font-serif">
        <div className="flex items-center gap-2">
          <Link href="/figures" className="hover:text-primary flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            All Figures
          </Link>
          <span>/</span>
          <Link href={`/figures#${figure.category.toLowerCase()}`} className="hover:text-primary">
            {figure.category}
          </Link>
          <span>/</span>
          <span className="text-foreground">{figure.name}</span>
        </div>
        
        <div className="flex items-center gap-2">
          {prevFigure ? (
            <Link 
              href={`/figure/${prevFigure.id}`}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-300 hover:border-primary hover:text-primary transition-colors"
              data-testid="button-prev-figure"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Previous</span>
            </Link>
          ) : (
            <span className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-200 text-stone-300 cursor-not-allowed">
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Previous</span>
            </span>
          )}
          {nextFigure ? (
            <Link 
              href={`/figure/${nextFigure.id}`}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-300 hover:border-primary hover:text-primary transition-colors"
              data-testid="button-next-figure"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <span className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-200 text-stone-300 cursor-not-allowed">
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </span>
          )}
        </div>
      </nav>

      <header className="space-y-5 border-b border-stone-300 pb-8 bg-white/60 -mx-4 px-4 py-6 rounded-lg shadow-sm">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="p-2.5 bg-primary/15 rounded-lg text-primary">
            {categoryIcons[figure.category]}
          </span>
          <span className="text-base text-stone-700 font-serif font-medium">{figure.category}</span>
          <span className={`text-sm px-2.5 py-1 rounded font-mono ${
            figure.difficulty === "Apprentice" ? "bg-emerald-100 text-emerald-800" :
            figure.difficulty === "Scholar" ? "bg-blue-100 text-blue-800" :
            "bg-amber-100 text-amber-800"
          }`}>
            {figure.difficulty}
          </span>
          {figure.examLevel && (
            <span className={`text-sm px-2.5 py-1 rounded font-serif ${
              figure.examLevel === "GCSE Core" ? "bg-green-100 text-green-800 border border-green-200" :
              figure.examLevel === "GCSE Higher" ? "bg-blue-100 text-blue-800 border border-blue-200" :
              figure.examLevel === "A-Level" ? "bg-purple-100 text-purple-800 border border-purple-200" :
              "bg-stone-100 text-stone-700 border border-stone-200"
            }`}>
              {figure.examLevel}
            </span>
          )}
          <div className="ml-auto">
            <ReportFigure
              figureId={figure.id}
              figureName={figure.name}
              variant="text"
              className="text-muted-foreground hover:text-foreground"
            />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary drop-shadow-sm">
          {figure.name}
        </h1>
        
        {figure.alsoKnownAs && (
          <p className="text-lg text-stone-800 font-serif">
            <span className="font-semibold">Also known as:</span> {figure.alsoKnownAs}
          </p>
        )}
        
        <p className="text-xl text-stone-700 font-serif italic">
          Pronunciation: {figure.pronunciation}
        </p>
      </header>

      <section className="space-y-4 bg-white/50 -mx-4 px-4 py-5 rounded-lg">
        <h2 className="text-3xl font-serif font-bold text-primary">Definition</h2>
        {(() => {
          const { modern, peacham } = splitDefinition(figure.definition);
          return (
            <div className="space-y-4">
              <p className="text-xl text-stone-800 font-serif leading-relaxed">
                {modern}
              </p>
              {peacham && (
                <p className="text-lg text-stone-700 font-serif italic leading-relaxed border-l-3 border-primary/40 pl-5">
                  {peacham}
                </p>
              )}
            </div>
          );
        })()}
      </section>

      <section className="space-y-4 bg-white/50 -mx-4 px-4 py-5 rounded-lg">
        <h2 className="text-3xl font-serif font-bold text-primary">Etymology</h2>
        <p className="text-xl text-stone-800 font-serif leading-relaxed">
          {figure.etymology}
        </p>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-serif font-bold text-primary">Examples</h2>
          <SuggestQuote figureId={figure.id} figureName={figure.name} />
        </div>
        
        <Card className="bg-white/80 border-stone-300 shadow-sm">
          <CardContent className="p-6">
            <div className="flex gap-3">
              <Quote className="w-8 h-8 text-primary/40 flex-shrink-0" />
              <div>
                <blockquote className="text-lg font-serif italic text-stone-800">
                  "{figure.example}"
                </blockquote>
                <p className="text-base text-muted-foreground mt-2 font-serif">
                  — {figure.exampleSource}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {figure.additionalExamples && figure.additionalExamples.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {figure.additionalExamples.map((ex, i) => (
              <Card key={i} className="bg-white/70 border-stone-300 shadow-sm">
                <CardContent className="p-4">
                  <blockquote className="text-base font-serif italic text-stone-800">
                    "{ex.text}"
                  </blockquote>
                  <p className="text-sm text-muted-foreground mt-2 font-serif">
                    — {ex.source}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-serif font-bold text-primary">How to Use {figure.name}</h2>
        <div className="prose prose-stone max-w-none font-serif">
          <p>
            <strong>{figure.name}</strong> is classified as a figure of <strong>{figure.category}</strong>, 
            meaning it primarily functions to {
              figure.category === "Grammar" ? "modify the structure or form of words and sentences" :
              figure.category === "Rhetoric" ? "enhance the style and arrangement of language for persuasive effect" :
              figure.category === "Logos" ? "construct and present reasoned arguments" :
              figure.category === "Pathos" ? "evoke emotional responses in the audience" :
              "establish the speaker's credibility and character"
            }.
          </p>
          <p>
            This device was catalogued by Henry Peacham in "The Garden of Eloquence" (1577) as a 
            {figure.difficulty === "Apprentice" ? " foundational" : 
             figure.difficulty === "Scholar" ? " intermediate" : " advanced"} rhetorical technique. 
            Writers like Shakespeare, Marlowe, and other Renaissance masters employed {figure.name.toLowerCase()} 
            to add depth and persuasive power to their works.
          </p>
        </div>
      </section>

      {(figure.primarySources && figure.primarySources.length > 0) || (figure.modernReferences && figure.modernReferences.length > 0) ? (
        <section className="space-y-4 bg-stone-50/50 rounded-lg p-6 border border-stone-200">
          <div className="flex items-center gap-2">
            <Library className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-serif font-bold text-primary">Sources & References</h2>
          </div>
          
          {figure.primarySources && figure.primarySources.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-stone-600 uppercase tracking-wide">Primary Sources</h3>
              <ul className="space-y-1">
                {figure.primarySources.map((source, i) => (
                  <li key={i} className="text-sm font-serif text-stone-700">
                    {source.author}, <em>{source.work}</em> ({source.year})
                    {source.note && <span className="text-stone-500"> — {source.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {figure.modernReferences && figure.modernReferences.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-stone-600 uppercase tracking-wide">Modern References</h3>
              <ul className="space-y-1">
                {figure.modernReferences.map((ref, i) => (
                  <li key={i} className="text-sm font-serif text-stone-600">{ref}</li>
                ))}
              </ul>
            </div>
          )}
          
          <Link href="/about-research" className="inline-flex items-center text-primary hover:underline text-sm font-serif mt-2">
            Learn about our research methodology →
          </Link>
        </section>
      ) : (
        <section className="text-center py-4">
          <Link href="/about-research" className="inline-flex items-center text-primary hover:underline text-sm font-serif">
            <Library className="w-4 h-4 mr-1" />
            Learn about our research methodology
          </Link>
        </section>
      )}

      {relatedFigures.length > 0 && (
        <section className="space-y-4 border-t border-stone-300 pt-8">
          <h2 className="text-2xl font-serif font-bold text-primary">Related Figures</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedFigures.map(related => (
              <Link key={related.id} href={`/figure/${related.id}`}>
                <div className="p-4 border border-stone-200 rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all">
                  <h3 className="font-serif font-semibold text-primary">{related.name}</h3>
                  <p className="text-sm text-stone-600 font-serif mt-1 line-clamp-2">
                    {related.definition}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <footer className="text-center py-8 border-t border-stone-300 space-y-4 bg-paper/40 -mx-4 px-4 rounded-lg">
        <Scroll className="w-10 h-10 mx-auto text-primary" />
        <h2 className="text-xl font-serif font-bold text-primary">Practice {figure.name}</h2>
        <p className="text-muted-foreground font-serif max-w-xl mx-auto">
          Test your knowledge of {figure.name} and {figures.length - 1} other rhetorical figures 
          with our interactive flashcards and quizzes.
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
    </article>
  );
}
