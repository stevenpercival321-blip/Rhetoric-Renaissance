import { Link } from "wouter";
import { BookOpen, Layers, ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

interface RootEntry {
  root: string;
  meaning: string;
  figures: string[];
  figureIds: string[];
}

const prefixes: RootEntry[] = [
  { root: "EPI-", meaning: "upon, over, in addition", figures: ["Epicrisis", "Epiphonema", "Epiphora", "Epiplexis", "Epistrophe", "Epithet", "Epizeuxis"], figureIds: ["epicrisis", "epiphonema", "epiphora", "epiplexis", "epistrophe", "epithet", "epizeuxis"] },
  { root: "PARA-", meaning: "beside, alongside, beyond", figures: ["Parable", "Paradiastole", "Paradox", "Paragoge", "Paralipsis", "Parallelism", "Paramythia"], figureIds: ["parable", "paradiastole", "paradox", "paragoge", "paralipsis", "parallelism", "paramythia"] },
  { root: "PRO-", meaning: "before, forward, in favor of", figures: ["Procatalepsis", "Prolepsis", "Prosopographia", "Prosopopoeia", "Prosthesis", "Proverb"], figureIds: ["procatalepsis", "prolepsis", "prosopographia", "prosopopoeia", "prosthesis", "proverb"] },
  { root: "ANA-", meaning: "up, back, again, repetition", figures: ["Anacoenosis", "Anadiplosis", "Anamnesis", "Anaphora", "Anastrophe"], figureIds: ["anacoenosis", "anadiplosis", "anamnesis", "anaphora", "anastrophe"] },
  { root: "APO-", meaning: "away from, separation", figures: ["Apocope", "Apophasis", "Aporia", "Aposiopesis", "Apostrophe"], figureIds: ["apocope", "apophasis", "aporia", "aposiopesis", "apostrophe"] },
  { root: "DIA-", meaning: "through, across, between", figures: ["Diacope", "Diaeresis", "Dialysis", "Diaphora", "Diatyposis"], figureIds: ["diacope", "diaeresis", "dialysis", "diaphora", "diatyposis"] },
  { root: "ANTI-", meaning: "against, opposite", figures: ["Antanaclasis", "Antapodosis", "Anthimeria", "Antimetabole", "Antiphrasis", "Antisthecon", "Antithesis", "Antonomasia"], figureIds: ["antanaclasis", "antapodosis", "anthimeria", "antimetabole", "antiphrasis", "antisthecon", "antithesis", "antonomasia"] },
  { root: "META-", meaning: "change, after, beyond", figures: ["Metalepsis", "Metaphor", "Metaplasmus", "Metastasis", "Metonymy"], figureIds: ["metalepsis", "metaphor", "metaplasmus", "metastasis", "metonymy"] },
  { root: "SYN-/SYM-", meaning: "together, with", figures: ["Symploce", "Synathroesmus", "Synchoresis", "Synecdoche", "Synonymia", "Systrophe"], figureIds: ["symploce", "synathroesmus", "synchoresis", "synecdoche", "synonymia", "systrophe"] },
  { root: "HYPER-", meaning: "over, beyond, excessive", figures: ["Hyperbaton", "Hyperbole"], figureIds: ["hyperbaton", "hyperbole"] },
  { root: "HYPO-", meaning: "under, below, less", figures: ["Hypophora", "Hypozeuxis"], figureIds: ["hypophora", "hypozeuxis"] },
  { root: "CATA-", meaning: "down, against, intensive", figures: ["Catachresis", "Catacosmesis"], figureIds: ["catachresis", "catacosmesis"] },
  { root: "PERI-", meaning: "around, about", figures: ["Periphrasis", "Perissologia"], figureIds: ["periphrasis", "perissologia"] },
  { root: "POLY-", meaning: "many, much", figures: ["Polyptoton", "Polysyndeton"], figureIds: ["polyptoton", "polysyndeton"] },
  { root: "HOMO-/HOMEO-", meaning: "same, similar", figures: ["Homeoptoton", "Homeoteleuton", "Homonymia"], figureIds: ["homeoptoton", "homeoteleuton", "homonymia"] },
  { root: "MESO-", meaning: "middle", figures: ["Mesarchia", "Mesodiplosis"], figureIds: ["mesarchia", "mesodiplosis"] },
  { root: "EPI-/EPAN-", meaning: "upon, back upon", figures: ["Epanalepsis", "Epanaphora", "Epanodos", "Epanorthosis", "Epanthodos"], figureIds: ["epanalepsis", "epanaphora", "epanodos", "epanorthosis", "epanthodos"] },
];

const suffixes: RootEntry[] = [
  { root: "-LOGIA", meaning: "speech, discourse, study of", figures: ["Acyrologia", "Aetiologia", "Amphibologia", "Bomphiologia", "Brachylogia", "Dicaeologia", "Macrologia", "Neologia", "Palilogia", "Perissologia", "Tautologia"], figureIds: ["acyrologia", "aetiologia", "amphibologia", "bomphiologia", "brachylogia", "dicaeologia", "macrologia", "neologia", "palilogia", "perissologia", "tautologia"] },
  { root: "-ATIO/-TIO", meaning: "action, process (Latin)", figures: ["Abominatio", "Commoratio", "Conduplicatio", "Consociatio", "Dehortatio", "Enumeratio", "Exuscitatio", "Gradatio", "Interrogatio", "Objurgatio", "Obsecratio", "Obtestatio", "Optatio", "Sermocinatio"], figureIds: ["abominatio", "commoratio", "conduplicatio", "consociatio", "dehortatio", "enumeratio", "exuscitatio", "gradatio", "interrogatio", "objurgatio", "obsecratio", "obtestatio", "optatio", "sermocinatio"] },
  { root: "-OSIS/-ESIS", meaning: "condition, state, process", figures: ["Anacoenosis", "Anadiplosis", "Antapodosis", "Diatyposis", "Epanorthosis", "Meiosis", "Mesodiplosis", "Mimesis", "Paromoiosis", "Tapinosis"], figureIds: ["anacoenosis", "anadiplosis", "antapodosis", "diatyposis", "epanorthosis", "meiosis", "mesodiplosis", "mimesis", "paromoiosis", "tapinosis"] },
  { root: "-GRAPHIA", meaning: "writing, description", figures: ["Chorographia", "Chronographia", "Dendrographia", "Pragmatographia", "Prosopographia", "Topographia"], figureIds: ["chorographia", "chronographia", "dendrographia", "pragmatographia", "prosopographia", "topographia"] },
  { root: "-PHORA", meaning: "carrying, bearing", figures: ["Anaphora", "Diaphora", "Epanaphora", "Epiphora", "Hypophora", "Metaphor"], figureIds: ["anaphora", "diaphora", "epanaphora", "epiphora", "hypophora", "metaphor"] },
  { root: "-LEPSIS", meaning: "taking, seizing", figures: ["Epanalepsis", "Metalepsis", "Procatalepsis", "Prolepsis", "Syllepsis"], figureIds: ["epanalepsis", "metalepsis", "procatalepsis", "prolepsis", "syllepsis"] },
  { root: "-POEIA", meaning: "making, creating", figures: ["Ethopoeia", "Onomatopoeia", "Pathopoeia", "Prosopopoeia"], figureIds: ["ethopoeia", "onomatopoeia", "pathopoeia", "prosopopoeia"] },
  { root: "-STROPHE", meaning: "turning", figures: ["Anastrophe", "Apostrophe", "Epistrophe", "Systrophe"], figureIds: ["anastrophe", "apostrophe", "epistrophe", "systrophe"] },
  { root: "-PHRASIS", meaning: "expression, speech", figures: ["Antiphrasis", "Paraphrasis", "Periphrasis"], figureIds: ["antiphrasis", "paraphrasis", "periphrasis"] },
  { root: "-THESIS", meaning: "placing, setting", figures: ["Antithesis", "Prosthesis", "Parenthesis"], figureIds: ["antithesis", "prosthesis", "parenthesis"] },
  { root: "-ZEUXIS", meaning: "yoking, joining", figures: ["Epizeuxis", "Hypozeuxis", "Zeugma"], figureIds: ["epizeuxis", "hypozeuxis", "zeugma"] },
  { root: "-PLOSIS/-DIPLOSIS", meaning: "doubling, folding", figures: ["Anadiplosis", "Mesodiplosis"], figureIds: ["anadiplosis", "mesodiplosis"] },
  { root: "-ISMUS/-ASMUS", meaning: "action, condition, practice", figures: ["Asteismus", "Characterismus", "Chiasmus", "Metaplasmus", "Mycterismus", "Onedismus", "Sarcasmus", "Solecism"], figureIds: ["asteismus", "characterismus", "chiasmus", "metaplasmus", "mycterismus", "onedismus", "sarcasmus", "solecism"] },
  { root: "-NESIS/-NOSIS", meaning: "recognition, condition", figures: ["Anamnesis", "Ecphonesis", "Philophronesis"], figureIds: ["anamnesis", "ecphonesis", "philophronesis"] },
  { root: "-PTOTON", meaning: "falling (grammatical case)", figures: ["Homeoptoton", "Omoeoptoton", "Polyptoton"], figureIds: ["homeoptoton", "omoeoptoton", "polyptoton"] },
  { root: "-CHRESIS", meaning: "use, usage", figures: ["Catachresis"], figureIds: ["catachresis"] },
  { root: "-DOSIS", meaning: "giving", figures: ["Antapodosis"], figureIds: ["antapodosis"] },
];

function RootCard({ entry, type }: { entry: RootEntry; type: "prefix" | "suffix" }) {
  return (
    <div className="bg-card/50 border border-stone-300 rounded-lg p-4 hover:border-primary/30 transition-colors" data-testid={`root-card-${entry.root.toLowerCase().replace(/[^a-z]/g, '')}`}>
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-xl font-serif font-bold text-primary">{entry.root}</h3>
        <span className="text-xs px-2 py-1 rounded bg-stone-100 text-stone-600 font-mono">
          {entry.figures.length} figures
        </span>
      </div>
      <p className="text-sm text-muted-foreground font-serif italic mb-3">
        "{entry.meaning}"
      </p>
      <div className="flex flex-wrap gap-1.5">
        {entry.figures.map((fig, i) => (
          <Link key={fig} href={`/figure/${entry.figureIds[i]}`}>
            <span 
              className="text-xs px-2 py-1 rounded bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-pointer font-serif"
              data-testid={`link-figure-${entry.figureIds[i]}`}
            >
              {fig}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Glossary() {
  useSEO({
    title: "Glossary of Greek & Latin Roots",
    description: "Learn the common prefixes and suffixes used in rhetorical figure names. Understanding these roots helps you decode and remember the 190+ figures of speech.",
    canonicalUrl: "https://www.witandword.co.uk/glossary",
  });

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <header className="text-center space-y-4 border-b border-stone-300 pb-8">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">
          Glossary of Roots
        </h1>
        <p className="text-lg text-muted-foreground font-serif max-w-3xl mx-auto">
          Many rhetorical figures share common Greek and Latin roots. Understanding these 
          prefixes and suffixes will help you decode unfamiliar terms and remember their meanings.
        </p>
        <p className="text-sm text-muted-foreground font-serif">
          {prefixes.length} prefixes • {suffixes.length} suffixes • Click any figure to learn more
        </p>
      </header>

      <section className="bg-paper/60 border border-stone-300 rounded-lg p-6">
        <h2 className="text-xl font-serif font-bold text-primary mb-4">How to Use This Guide</h2>
        <div className="prose prose-stone max-w-none font-serif text-sm">
          <p>
            When you encounter an unfamiliar rhetorical figure, break it into parts. For example, 
            <strong> "Epanalepsis"</strong> combines <em>epi-</em> (upon) + <em>ana-</em> (back) + 
            <em>-lepsis</em> (taking) = "taking back upon" – which describes repeating the beginning 
            at the end of a clause.
          </p>
          <p>
            Similarly, <strong>"Antimetabole"</strong> uses <em>anti-</em> (against/opposite) + 
            <em>meta-</em> (change) + <em>-bole</em> (throwing) = "throwing change against" – 
            describing the reversal of word order (as in "Ask not what your country can do for you...").
          </p>
        </div>
      </section>

      <section id="prefixes" className="scroll-mt-8">
        <div className="flex items-center gap-3 mb-6 border-b border-stone-300 pb-4">
          <span className="p-2 bg-primary/10 rounded-lg text-primary">
            <ArrowRight className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-2xl font-serif font-bold text-primary">Prefixes</h2>
            <p className="text-sm text-muted-foreground font-serif">Greek & Latin word beginnings</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {prefixes.map(entry => (
            <RootCard key={entry.root} entry={entry} type="prefix" />
          ))}
        </div>
      </section>

      <section id="suffixes" className="scroll-mt-8">
        <div className="flex items-center gap-3 mb-6 border-b border-stone-300 pb-4">
          <span className="p-2 bg-primary/10 rounded-lg text-primary">
            <Layers className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-2xl font-serif font-bold text-primary">Suffixes</h2>
            <p className="text-sm text-muted-foreground font-serif">Greek & Latin word endings</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {suffixes.map(entry => (
            <RootCard key={entry.root} entry={entry} type="suffix" />
          ))}
        </div>
      </section>

      <section className="bg-paper/60 border border-stone-300 rounded-lg p-6 text-center">
        <BookOpen className="w-8 h-8 text-primary mx-auto mb-3" />
        <h3 className="text-lg font-serif font-bold text-primary mb-2">Ready to Practice?</h3>
        <p className="text-sm text-muted-foreground font-serif mb-4">
          Test your knowledge of rhetorical figures with our interactive quizzes.
        </p>
        <Link href="/quiz">
          <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-serif hover:bg-primary/90 transition-colors" data-testid="button-start-quiz">
            Start a Quiz
          </button>
        </Link>
      </section>
    </div>
  );
}
