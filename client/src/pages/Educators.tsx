import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, BookOpen, CheckCircle, Users, Award, ArrowLeft, School, FileText, Target, Shield, Mail } from "lucide-react";
import { useEffect } from "react";
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";

const gcseCoreFigures = [
  { name: "Metaphor", description: "Comparison without 'like' or 'as'" },
  { name: "Simile", description: "Comparison using 'like' or 'as'" },
  { name: "Personification (Prosopopoeia)", description: "Giving human traits to objects" },
  { name: "Alliteration", description: "Repeated initial consonant sounds" },
  { name: "Hyperbole", description: "Exaggeration for emphasis" },
  { name: "Rhetorical Question (Erotesis)", description: "Questions not requiring answers" },
  { name: "Tricolon (Rule of Three)", description: "Three-part lists for rhythm" },
  { name: "Repetition (Epizeuxis)", description: "Immediate word repetition" },
  { name: "Anaphora", description: "Repetition at start of clauses" },
  { name: "Emotive Language (Pathopoeia)", description: "Language evoking emotion" },
];

const gcseHigherFigures = [
  { name: "Antithesis (Juxtaposition)", description: "Contrasting ideas placed side by side" },
  { name: "Synecdoche", description: "Part represents whole" },
  { name: "Semantic Field", description: "Groups of related words" },
  { name: "Epiphora (Epistrophe)", description: "Repetition at end of clauses" },
  { name: "Anadiplosis", description: "End of one clause begins next" },
  { name: "Climax", description: "Building intensity" },
  { name: "Asyndeton", description: "Omitting conjunctions" },
  { name: "Polysyndeton", description: "Many conjunctions" },
  { name: "Parenthesis", description: "Inserted explanatory phrase" },
];

const aLevelFigures = [
  { name: "Chiasmus", description: "AB/BA criss-cross structure" },
  { name: "Zeugma", description: "One word governs multiple meanings" },
  { name: "Metonymy", description: "Substituting related concept" },
  { name: "Litotes", description: "Understatement using negatives" },
  { name: "Oxymoron", description: "Contradictory terms combined" },
  { name: "Ironia", description: "Saying opposite of meaning" },
  { name: "Catachresis", description: "Deliberate misuse of words" },
  { name: "Apophasis (Praeteritio)", description: "Mentioning by denying" },
  { name: "Syllepsis", description: "Word used in two senses" },
  { name: "Hendiadys", description: "Two nouns for one idea" },
];

const examBoards = [
  {
    name: "AQA",
    spec: "Paper 2, Question 5",
    coverage: "100% of required persuasive devices",
    details: "Direct alignment with spoken language assessment and persuasive writing requirements"
  },
  {
    name: "Edexcel",
    spec: "IGCSE Section B",
    coverage: "100% of rhetorical techniques",
    details: "Covers DAN FOREST PIE framework and advanced persuasive devices"
  },
  {
    name: "OCR",
    spec: "Spoken Language & Writing",
    coverage: "100% of figurative language",
    details: "Comprehensive coverage of schemes, tropes, and persuasive strategies"
  },
];

const educatorStructuredData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "Wit and Word",
  "description": "Curriculum-aligned rhetorical training for GCSE and A-Level English Language & Literature",
  "url": "https://www.witandword.co.uk",
  "sameAs": ["https://www.witandword.co.uk/educators"],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Rhetorical Figures Curriculum",
    "itemListElement": [
      {
        "@type": "Course",
        "name": "GCSE Core Rhetorical Devices",
        "description": "Foundation-level rhetorical figures including metaphor, simile, personification, and alliteration - aligned with AQA, Edexcel, and OCR GCSE English specifications",
        "provider": { "@type": "Organization", "name": "Wit and Word" },
        "educationalLevel": "GCSE",
        "inLanguage": "en-GB"
      },
      {
        "@type": "Course", 
        "name": "GCSE Higher Rhetorical Devices",
        "description": "Advanced GCSE figures including antithesis, synecdoche, and semantic fields - targeting Grade 7-9 achievement",
        "provider": { "@type": "Organization", "name": "Wit and Word" },
        "educationalLevel": "GCSE Higher",
        "inLanguage": "en-GB"
      },
      {
        "@type": "Course",
        "name": "A-Level Rhetorical Analysis",
        "description": "University-level rhetorical figures including chiasmus, zeugma, and metonymy for A-Level English Language and Literature",
        "provider": { "@type": "Organization", "name": "Wit and Word" },
        "educationalLevel": "A-Level",
        "inLanguage": "en-GB"
      }
    ]
  }
};

export default function Educators() {
  useSEO({
    title: "For Educators - GCSE & A-Level English Rhetoric Resources",
    description: "Curriculum-aligned rhetorical training for UK schools. Covers 210 figures aligned with AQA, Edexcel, and OCR GCSE/A-Level English specifications. Free teacher resources and school licensing available.",
    canonicalUrl: "https://www.witandword.co.uk/educators",
    structuredData: educatorStructuredData,
  });

  useEffect(() => {
    let tag = document.querySelector('meta[name="robots"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", "robots");
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", "noindex, nofollow");
    return () => {
      tag?.setAttribute("content", "index, follow");
    };
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-10 px-4 py-8">
      <Link href="/" className="inline-flex items-center text-primary hover:underline font-serif mb-4" data-testid="link-back-home">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Home
      </Link>

      <header className="text-center space-y-4 border-b border-stone-300 pb-8">
        <School className="w-16 h-16 mx-auto text-primary" />
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">
          For Educators
        </h1>
        <p className="text-lg text-muted-foreground font-serif max-w-2xl mx-auto">
          Curriculum-aligned rhetorical training for GCSE and A-Level English Language &amp; Literature
        </p>
      </header>

      <section className="space-y-6">
        <div className="bg-gradient-to-r from-primary/5 via-amber-50 to-primary/5 rounded-lg p-6 md:p-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <Award className="w-12 h-12 mx-auto text-primary" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">
              100% Curriculum Coverage
            </h2>
            <p className="font-serif text-stone-700 text-lg">
              Wit and Word covers <strong>every rhetorical device</strong> required by AQA, Edexcel, and OCR 
              for GCSE English Language Paper 2 and A-Level English specifications.
            </p>
            <p className="font-serif text-stone-600">
              From anaphora to zeugma — every figure your students need for Grade 7-9 and beyond.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary flex items-center gap-2">
          <FileText className="w-6 h-6" />
          Exam Board Alignment
        </h2>
        
        <div className="grid md:grid-cols-3 gap-4">
          {examBoards.map((board) => (
            <Card key={board.name} className="bg-card/50 backdrop-blur border-stone-300" data-testid={`card-examboard-${board.name.toLowerCase()}`}>
              <CardHeader className="pb-2">
                <CardTitle className="font-serif text-xl text-primary">{board.name}</CardTitle>
                <CardDescription className="font-serif font-semibold text-stone-700">
                  {board.spec}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-serif font-semibold">{board.coverage}</span>
                </div>
                <p className="font-serif text-sm text-stone-600">{board.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary flex items-center gap-2">
          <Target className="w-6 h-6" />
          Figures by Exam Level
        </h2>

        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-green-50 to-stone-50 border-green-200" data-testid="card-gcse-core">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <BookOpen className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <CardTitle className="font-serif text-lg text-green-800">GCSE Core (Grades 4-6)</CardTitle>
                  <CardDescription className="font-serif">Essential figures every student must know</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-2">
                {gcseCoreFigures.map((figure) => (
                  <div key={figure.name} className="flex items-start gap-2 font-serif text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-stone-800">{figure.name}</span>
                      <span className="text-stone-500"> — {figure.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-stone-50 border-blue-200" data-testid="card-gcse-higher">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Award className="w-6 h-6 text-blue-700" />
                </div>
                <div>
                  <CardTitle className="font-serif text-lg text-blue-800">GCSE Higher (Grades 7-9)</CardTitle>
                  <CardDescription className="font-serif">Advanced figures for top-band achievement</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-2">
                {gcseHigherFigures.map((figure) => (
                  <div key={figure.name} className="flex items-start gap-2 font-serif text-sm">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-stone-800">{figure.name}</span>
                      <span className="text-stone-500"> — {figure.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-stone-50 border-purple-200" data-testid="card-alevel">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-purple-700" />
                </div>
                <div>
                  <CardTitle className="font-serif text-lg text-purple-800">A-Level &amp; Beyond</CardTitle>
                  <CardDescription className="font-serif">Sophisticated devices for advanced literary analysis</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-2">
                {aLevelFigures.map((figure) => (
                  <div key={figure.name} className="flex items-start gap-2 font-serif text-sm">
                    <CheckCircle className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-stone-800">{figure.name}</span>
                      <span className="text-stone-500"> — {figure.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        <p className="text-center font-serif text-stone-600 text-sm italic">
          Plus 160+ additional figures covering the full range of classical and Renaissance rhetoric
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary flex items-center gap-2">
          <Users className="w-6 h-6" />
          Why Schools Choose Wit and Word
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <Card className="bg-paper/60 border-stone-300">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-primary" />
                <h3 className="font-serif font-bold text-lg">Scholarly Authenticity</h3>
              </div>
              <p className="font-serif text-stone-600">
                Definitions derived from Henry Peacham's "Garden of Eloquence" (1593) and other Renaissance primary sources. 
                Cross-referenced with modern scholarship for accuracy.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-paper/60 border-stone-300">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-3">
                <Target className="w-8 h-8 text-primary" />
                <h3 className="font-serif font-bold text-lg">Gamified Learning</h3>
              </div>
              <p className="font-serif text-stone-600">
                Interactive quizzes, spaced repetition flashcards, and progress tracking keep students engaged. 
                Challenge mode lets students compete with classmates.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-paper/60 border-stone-300">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-primary" />
                <h3 className="font-serif font-bold text-lg">Literary Examples</h3>
              </div>
              <p className="font-serif text-stone-600">
                Every figure illustrated with examples from Shakespeare, the Bible, Milton, and classical literature — 
                the texts students encounter in their studies.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-paper/60 border-stone-300">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-3">
                <Shield className="w-8 h-8 text-primary" />
                <h3 className="font-serif font-bold text-lg">GDPR Compliant</h3>
              </div>
              <p className="font-serif text-stone-600">
                UK-based, fully GDPR compliant. Data processing agreements available for schools. 
                No third-party advertising or data selling.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary">School Licensing</h2>
        
        <Card className="bg-gradient-to-r from-amber-50 via-paper to-amber-50 border-amber-200">
          <CardContent className="p-6 md:p-8 space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-serif font-bold text-lg text-primary">What's Included</h3>
                <ul className="space-y-2 font-serif text-stone-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Full access to 210 rhetorical figures</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Unlimited quizzes at all difficulty levels</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Spaced repetition flashcard system</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Student vs student challenge mode</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Progress tracking for each student</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-serif font-bold text-lg text-primary">Flexible Pricing</h3>
                <ul className="space-y-2 font-serif text-stone-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Per-student licensing</strong> from £3-5/year</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Whole-school flat fee</strong> from £299/year</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Multi-academy trust discounts</strong> available</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Free 30-day pilot</strong> for one class</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="bg-gradient-to-r from-primary/10 via-amber-100 to-primary/10 rounded-lg p-8 text-center space-y-6">
        <Mail className="w-12 h-12 mx-auto text-primary" />
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">
          Request a School Demo
        </h2>
        <p className="font-serif text-stone-700 max-w-2xl mx-auto">
          See how Wit and Word can enhance your English department's teaching of rhetorical devices. 
          We offer free demonstrations and pilot programmes for interested schools.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="mailto:admin@witandword.co.uk?subject=School Demo Request" data-testid="link-request-demo">
            <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-5 font-serif bg-primary hover:bg-primary/90" data-testid="button-request-demo">
              <Mail className="w-5 h-5 mr-2" />
              Request Demo
            </Button>
          </a>
          <Link href="/figures">
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-5 font-serif border-primary/50 hover:bg-primary/10" data-testid="button-browse-figures">
              <BookOpen className="w-5 h-5 mr-2" />
              Browse All Figures
            </Button>
          </Link>
        </div>
        <p className="text-sm text-muted-foreground font-serif">
          Contact: admin@witandword.co.uk
        </p>
      </section>
    </div>
  );
}
