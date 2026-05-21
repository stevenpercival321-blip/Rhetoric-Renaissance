import { figures } from "@/lib/data";
import { Link, useParams } from "wouter";
import { BookOpen, Feather, Scale, Heart, Users, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Quote, Scroll, Library, GraduationCap, CheckCircle2 } from "lucide-react";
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

const GENERIC_SOURCE_PATTERN = /generic|common|modern english|classic example|modern usage|traditional|everyday|tudor example|rhetorical example|political example|renaissance poetry|logic example|proverb|vow|illustration|constructed|typical/i;

// Maps lowercased substrings of work titles to their authors
const WORK_TO_AUTHOR: Record<string, string> = {
  // Shakespeare — plays
  "macbeth": "Shakespeare",
  "hamlet": "Shakespeare",
  "othello": "Shakespeare",
  "romeo and juliet": "Shakespeare",
  "king lear": "Shakespeare",
  "the tempest": "Shakespeare",
  "merchant of venice": "Shakespeare",
  "midsummer night's dream": "Shakespeare",
  "as you like it": "Shakespeare",
  "twelfth night": "Shakespeare",
  "winter's tale": "Shakespeare",
  "much ado about nothing": "Shakespeare",
  "king john": "Shakespeare",
  "henry iv": "Shakespeare",
  "henry v": "Shakespeare",
  "richard ii": "Shakespeare",
  "richard iii": "Shakespeare",
  "measure for measure": "Shakespeare",
  "taming of the shrew": "Shakespeare",
  "julius caesar": "Shakespeare",
  "coriolanus": "Shakespeare",
  "antony and cleopatra": "Shakespeare",
  "comedy of errors": "Shakespeare",
  "love's labour's lost": "Shakespeare",
  "pericles": "Shakespeare",
  "cymbeline": "Shakespeare",
  "merry wives": "Shakespeare",
  "troilus and cressida": "Shakespeare",
  // Shakespeare — sonnets
  "sonnet": "Shakespeare",
  // Dickens
  "christmas carol": "Dickens",
  "pickwick papers": "Dickens",
  "great expectations": "Dickens",
  "oliver twist": "Dickens",
  "bleak house": "Dickens",
  "david copperfield": "Dickens",
  "tale of two cities": "Dickens",
  "little dorrit": "Dickens",
  "dombey and son": "Dickens",
  "hard times": "Dickens",
  // Poe
  "the raven": "Poe",
  "tell-tale heart": "Poe",
  "annabel lee": "Poe",
  "the bells": "Poe",
  // Tennyson
  "the princess": "Tennyson",
  "in memoriam": "Tennyson",
  "the charge of the light brigade": "Tennyson",
  // Milton
  "paradise lost": "Milton",
  "paradise regained": "Milton",
  // Keats
  "ode to a nightingale": "Keats",
  "ode on a grecian urn": "Keats",
  "la belle dame": "Keats",
  "endymion": "Keats",
  // Fitzgerald
  "great gatsby": "Fitzgerald",
  // Stevenson
  "jekyll and hyde": "Stevenson",
  "dr jekyll": "Stevenson",
  // Others
  "confessions of an english opium": "De Quincey",
  "garden of eloquence": "Peacham",
  "faerie queene": "Spenser",
};

// Known author names to detect anywhere in a source string
const KNOWN_AUTHORS = /\b(Shakespeare|Dickens|Keats|Milton|Austen|Poe|Tennyson|Fitzgerald|De Quincey|Stevenson|Peacham|Chaucer|Spenser|Donne|Herbert|Marvell|Wordsworth|Coleridge|Byron|Shelley|Browning|Hardy|Conrad|George Eliot|Eliot|Woolf|Joyce|Hemingway|Orwell|Thoreau|Virgil|Homer|Cicero|Ovid|Horace|Aristotle|Plato)\b/;

function getAuthorRef(source: string): string {
  if (GENERIC_SOURCE_PATTERN.test(source)) return "the writer";

  // 1. Check for an explicit known author name anywhere in the source string
  //    (handles "(Shakespeare)", "Edgar Allan Poe", "Alfred, Lord Tennyson", etc.)
  const authorMatch = source.match(KNOWN_AUTHORS);
  if (authorMatch) return authorMatch[1];

  // 2. Check work-title → author mapping
  const lower = source.toLowerCase();
  for (const [work, author] of Object.entries(WORK_TO_AUTHOR)) {
    if (lower.includes(work)) return author;
  }

  return "the writer";
}

export default function FigureDetail() {
  const { id } = useParams<{ id: string }>();
  const figure = figures.find(f => f.id === id);
  const { isAuthenticated, isGuest, isPremium } = useAuth();
  
  const currentIndex = figures.findIndex(f => f.id === id);
  const prevFigure = currentIndex > 0 ? figures[currentIndex - 1] : null;
  const nextFigure = currentIndex < figures.length - 1 ? figures[currentIndex + 1] : null;

  const seoTitle = figure
    ? figure.seoTitle
      ?? (figure.alsoKnownAs
        ? `${figure.name} (${figure.alsoKnownAs}): GCSE Examples & Exam Technique`
        : `${figure.name}: GCSE Examples & Exam Technique`)
    : "Figure Not Found";

  const seoDescription = figure
    ? figure.seoDescription
      ?? `${figure.name}${figure.alsoKnownAs ? ` (${figure.alsoKnownAs})` : ''} — definition, worked literary examples, and a model WHAT–HOW–WHY exam paragraph for GCSE and A-Level English. Learn how to identify it and write about it for top marks.`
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

      <header className="readable-box space-y-5">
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

      <section className="readable-box space-y-4">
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

      <section className="readable-box space-y-4">
        <h2 className="text-3xl font-serif font-bold text-primary">Etymology</h2>
        <p className="text-xl text-stone-800 font-serif leading-relaxed">
          {figure.etymology}
        </p>
      </section>

      <section className="readable-box space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-serif font-bold text-primary">Examples</h2>
          <SuggestQuote figureId={figure.id} figureName={figure.name} />
        </div>
        
        <Card className="bg-stone-50 border-stone-200 shadow-sm">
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

      <section className="readable-box space-y-6">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-serif font-bold text-primary">Exam Guidance</h2>
          {figure.examLevel && (
            <span className={`ml-auto text-xs px-2.5 py-1 rounded font-serif ${
              figure.examLevel === "GCSE Core" ? "bg-green-100 text-green-800 border border-green-200" :
              figure.examLevel === "GCSE Higher" ? "bg-blue-100 text-blue-800 border border-blue-200" :
              figure.examLevel === "A-Level" ? "bg-purple-100 text-purple-800 border border-purple-200" :
              "bg-stone-100 text-stone-700 border border-stone-200"
            }`}>
              {figure.examLevel}
            </span>
          )}
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 space-y-3">
          <h3 className="font-serif font-semibold text-stone-800 text-base">How to identify it</h3>
          <p className="font-serif text-stone-700 leading-relaxed text-base">
            {figure.category === "Grammar" && <>Look for places where the sentence structure feels unusual — where a writer has broken a grammatical convention deliberately. <strong>{figure.name}</strong> involves: {figure.definition.split('.')[0]}.</>}
            {figure.category === "Rhetoric" && <>Look for patterns in the language — repetition, mirroring, or parallel structure. <strong>{figure.name}</strong> is characterised by: {figure.definition.split('.')[0]}.</>}
            {figure.category === "Logos" && <>Look for the logical structure of the argument — how claims are set up, supported, or dismissed. <strong>{figure.name}</strong> involves: {figure.definition.split('.')[0]}.</>}
            {figure.category === "Pathos" && <>Look for language that is charged with feeling — strong adjectives, vivid imagery, or direct address. <strong>{figure.name}</strong> works by: {figure.definition.split('.')[0]}.</>}
            {figure.category === "Ethos" && <>Look for moments where the writer draws attention to their own authority, experience, or values. <strong>{figure.name}</strong> involves: {figure.definition.split('.')[0]}.</>}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-serif font-semibold text-stone-800 text-base">WHAT – HOW – WHY: worked example</h3>
          <p className="font-serif text-stone-600 text-sm leading-relaxed">
            Here is how to apply the framework to the example above — <em>"{figure.example.length > 80 ? figure.example.slice(0, 80) + '…' : figure.example}"</em> ({figure.exampleSource}):
          </p>
          <div className="space-y-3">
            <div className="flex gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
              <div>
                <span className="font-serif font-semibold text-stone-800">WHAT — </span>
                <span className="font-serif text-stone-700">
                  The writer uses <strong>{figure.name.toLowerCase()}</strong> in the {
                    figure.category === "Grammar" ? "grammatical structure" :
                    figure.category === "Pathos" ? "emotionally charged language" :
                    figure.category === "Logos" ? "logical construction" :
                    figure.category === "Ethos" ? "appeal to authority" :
                    "arrangement of language"
                  }: "{figure.example.length > 60 ? figure.example.slice(0, 60) + '…' : figure.example}". Name the technique precisely — examiners reward accurate use of terminology.
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <span className="font-serif font-semibold text-stone-800">HOW — </span>
                <span className="font-serif text-stone-700">
                  {figure.name} works by {figure.definition.split('.')[0].charAt(0).toLowerCase() + figure.definition.split('.')[0].slice(1)}. In this example, the {
                    figure.category === "Grammar" ? "structure of the sentence itself carries the meaning" :
                    figure.category === "Rhetoric" ? "patterning of the language creates cumulative force" :
                    figure.category === "Logos" ? "logic of the construction makes the point hard to refute" :
                    figure.category === "Pathos" ? "choice of words targets the reader's emotions directly" :
                    "speaker's positioning establishes trust with the audience"
                  }.
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
              <div>
                <span className="font-serif font-semibold text-stone-800">WHY — </span>
                <span className="font-serif text-stone-700">
                  Consider why {getAuthorRef(figure.exampleSource)} chose {figure.name.toLowerCase()} here rather than stating the idea plainly. The technique {
                    figure.category === "Grammar" ? "shapes the reader's experience of pace and emphasis" :
                    figure.category === "Rhetoric" ? "makes the idea more memorable and persuasive than a plain statement would" :
                    figure.category === "Logos" ? "makes the argument feel logical and difficult to dismiss" :
                    figure.category === "Pathos" ? "creates an emotional bond between writer and reader that plain language cannot achieve" :
                    "positions the writer as trustworthy, making the reader more receptive to what follows"
                  }. What specific feeling, belief, or understanding is the writer trying to create at this moment?
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-stone-50 border border-stone-200 rounded-lg p-5 space-y-2">
          <h3 className="font-serif font-semibold text-stone-800 text-base">
            {figure.examLevel === "GCSE Core" || figure.examLevel === "GCSE Higher" ? "GCSE exam tip" :
             figure.examLevel === "A-Level" ? "A-Level exam tip" : "Exam tip"}
          </h3>
          <p className="font-serif text-stone-700 leading-relaxed text-base">
            {/* Vary by difficulty AND category for more distinct advice */}
            {figure.difficulty === "Apprentice" && figure.category === "Grammar" && <>
              <strong>{figure.name}</strong> is one of the most accessible grammatical figures to spot in an unseen text. Because it works at the level of sentence structure, you can often identify it even before you fully understand a passage. Once you find it, explain how the structural choice controls the reader's pace or emphasis — this alone can earn marks in the analysis questions.
            </>}
            {figure.difficulty === "Apprentice" && figure.category === "Rhetoric" && <>
              <strong>{figure.name}</strong> is a foundational rhetorical technique — one examiners expect GCSE students to recognise reliably. When you identify it, don't just name it: show how the pattern in the language reinforces the writer's message. A strong answer links the technique directly to purpose and effect.
            </>}
            {figure.difficulty === "Apprentice" && figure.category === "Pathos" && <>
              <strong>{figure.name}</strong> is a key technique for emotional appeal, and one of the most commonly rewarded in GCSE analysis tasks. When you find it, identify the specific emotion being targeted — is it sympathy, fear, anger, pride? Then explain how the language achieves that effect and why the writer needs that emotional response from the reader at this point.
            </>}
            {figure.difficulty === "Apprentice" && figure.category === "Logos" && <>
              <strong>{figure.name}</strong> is a straightforward logical device that strengthens an argument. When you find it in a non-fiction text, explain both what the argument is and how this technique makes it more persuasive — examiners want to see that you understand the reasoning, not just the label.
            </>}
            {figure.difficulty === "Apprentice" && figure.category === "Ethos" && <>
              <strong>{figure.name}</strong> is a technique for establishing credibility — and it appears frequently in speeches, opinion articles, and non-fiction writing. When you identify it, ask: what does the writer want the reader to think of them? How does this trust or authority serve their overall argument?
            </>}
            {figure.difficulty === "Scholar" && figure.category === "Grammar" && <>
              <strong>{figure.name}</strong> is an intermediate grammatical figure that rewards close reading. Because it manipulates sentence structure in a less obvious way than basic figures, identifying it accurately shows sophisticated analytical skill. Explain not just what it does but why the writer would prefer this structural choice over a simpler alternative.
            </>}
            {figure.difficulty === "Scholar" && figure.category === "Rhetoric" && <>
              Identifying <strong>{figure.name}</strong> in an unseen text places you in the higher mark bands for GCSE Paper 2 and A-Level Language work. It is more subtle than basic repetition or contrast, so naming it precisely and explaining how the pattern shapes meaning will distinguish your answer from less specific responses.
            </>}
            {figure.difficulty === "Scholar" && figure.category === "Pathos" && <>
              <strong>{figure.name}</strong> creates emotional effect through a more nuanced mechanism than straightforward emotive vocabulary. When you find it, explain how the technique works indirectly — how does the form itself generate feeling, rather than just the words? This level of analysis is what moves GCSE and A-Level answers into the top grades.
            </>}
            {figure.difficulty === "Scholar" && figure.category === "Logos" && <>
              <strong>{figure.name}</strong> is an intermediate logical figure. Beyond identifying it, consider whether the argument it constructs is actually sound — does the reasoning hold up, or is the writer using the technique to make a weak claim appear strong? Evaluating the effectiveness of the argument, not just describing it, is what examiners look for at higher levels.
            </>}
            {figure.difficulty === "Scholar" && figure.category === "Ethos" && <>
              <strong>{figure.name}</strong> works to establish credibility in a more sophisticated way than simply claiming expertise. When you analyse it, consider how the technique positions the writer in relation to the reader — is it inclusive, authoritative, humble? The specific relationship it creates matters as much as the fact that it builds trust.
            </>}
            {figure.difficulty === "Master" && figure.category === "Grammar" && <>
              <strong>{figure.name}</strong> is an advanced grammatical figure that most students will not recognise without dedicated study. Identifying and accurately explaining it in an exam will mark your response as exceptionally well-informed. At A-Level, connect it to the wider stylistic choices of the text — why might this writer favour structural complexity here?
            </>}
            {figure.difficulty === "Master" && figure.category === "Rhetoric" && <>
              <strong>{figure.name}</strong> is an advanced rhetorical technique rarely discussed in standard GCSE or A-Level teaching. If you encounter it in an exam, describing it as a deliberate and sophisticated patterning of language — and explaining its specific effect — will set your analysis apart. At A-Level, consider whether it appears across a whole text as part of the writer's characteristic style.
            </>}
            {figure.difficulty === "Master" && figure.category === "Pathos" && <>
              <strong>{figure.name}</strong> creates emotional effect through an advanced mechanism. At A-Level, the best responses will consider not just what emotion is evoked but how the technique manipulates the reader's response — and whether that manipulation is appropriate to the writer's purpose and context. Does it feel earned, or does it risk appearing manipulative?
            </>}
            {figure.difficulty === "Master" && figure.category === "Logos" && <>
              <strong>{figure.name}</strong> is a sophisticated logical figure. At A-Level, analysing it requires you to evaluate the quality of the reasoning, not just its presence. Ask: does the technique strengthen a genuine argument, or is it used to disguise logical gaps? This kind of critical evaluation distinguishes the highest-grade responses.
            </>}
            {figure.difficulty === "Master" && figure.category === "Ethos" && <>
              <strong>{figure.name}</strong> is a nuanced ethical appeal that operates below the surface of the text. At A-Level, explore how it positions the speaker within a specific social, political, or cultural context — credibility is never neutral. Consider how a different audience might read the appeal differently.
            </>}
          </p>
          {(figure.examLevel === "GCSE Core" || figure.examLevel === "GCSE Higher") && (
            <p className="font-serif text-stone-600 text-sm leading-relaxed mt-2">
              For AQA English Language Paper 2 Question 3 and Question 4, identifying {figure.name.toLowerCase()} and explaining its effect is exactly the kind of evidence that pushes answers into the higher mark bands. The same applies to the equivalent questions in Edexcel and OCR papers.
            </p>
          )}
          {figure.examLevel === "A-Level" && (
            <p className="font-serif text-stone-600 text-sm leading-relaxed mt-2">
              At A-Level, go beyond identification: consider the writer's intent, the historical and cultural context of the technique, and how different readers might respond. In Language Investigation and Comparative Study tasks, precise use of {figure.name.toLowerCase()} as a technical term shows the kind of linguistic sophistication that characterises top-grade responses.
            </p>
          )}
        </div>
      </section>

      {(figure.primarySources && figure.primarySources.length > 0) || (figure.modernReferences && figure.modernReferences.length > 0) ? (
        <section className="readable-box space-y-4">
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
        <h2 className="text-xl font-serif font-bold text-primary">Test Yourself on {figure.name}</h2>
        <p className="text-muted-foreground font-serif max-w-xl mx-auto">
          Can you identify {figure.name} in an unseen passage? Take a quiz to find out — then try the other {figures.length - 1} rhetorical figures in the Garden.
        </p>
        {isAuthenticated || isGuest ? (
          <>
            <Link href="/quiz">
              <button className="mt-4 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-serif hover:bg-primary/90 transition-colors">
                Start Quiz
              </button>
            </Link>
            {!isPremium && (figure.difficulty === "Scholar" || figure.difficulty === "Master") && (
              <p className="text-sm text-amber-700 font-serif mt-2">
                <span className="font-semibold">{figure.name}</span> is a {figure.difficulty}-level figure.{" "}
                <Link href="/upgrade" className="underline hover:no-underline">Upgrade</Link> to include it in your quizzes.
              </p>
            )}
          </>
        ) : (
          <>
            <a href="/login">
              <button className="mt-4 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-serif hover:bg-primary/90 transition-colors">
                Sign Up Free to Take the Quiz
              </button>
            </a>
            <p className="text-sm text-muted-foreground font-serif">
              Free access includes 49 figures and 20 questions per day. No card required.
            </p>
          </>
        )}
      </footer>
    </article>
  );
}
