import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, 
  GraduationCap, 
  BookOpen, 
  Target, 
  Trophy,
  CheckCircle,
  Sparkles,
  Brain,
  Zap,
  Star
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const studentStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GCSE & A-Level English Revision - Rhetorical Devices",
  "description": "Free revision tool for GCSE and A-Level English students. Master 210 rhetorical devices with interactive quizzes. Aligned with AQA, Edexcel, OCR exam specifications.",
  "url": "https://www.witandword.co.uk/students",
  "mainEntity": {
    "@type": "Course",
    "name": "Rhetorical Devices for GCSE & A-Level English",
    "description": "Interactive revision covering metaphor, simile, personification, antithesis, and 200+ more rhetorical figures. Perfect for English Language Paper 2 and Literature analysis.",
    "provider": {
      "@type": "Organization",
      "name": "Wit and Word"
    },
    "educationalLevel": ["GCSE", "A-Level"],
    "inLanguage": "en-GB",
    "hasCourseInstance": [
      {
        "@type": "CourseInstance",
        "name": "GCSE English Language Revision",
        "courseMode": "online"
      },
      {
        "@type": "CourseInstance", 
        "name": "A-Level English Language & Literature Revision",
        "courseMode": "online"
      }
    ]
  },
  "audience": {
    "@type": "EducationalAudience",
    "educationalRole": "student",
    "audienceType": "GCSE and A-Level English students"
  }
};

const examBoards = [
  { name: "AQA", papers: ["English Language Paper 2", "English Literature"] },
  { name: "Edexcel", papers: ["English Language Paper 2", "English Literature"] },
  { name: "OCR", papers: ["English Language", "English Literature"] },
];

const keyFigures = [
  { name: "Metaphor", level: "GCSE Core", example: '"Life is a journey"' },
  { name: "Simile", level: "GCSE Core", example: '"As brave as a lion"' },
  { name: "Personification", level: "GCSE Core", example: '"The wind whispered"' },
  { name: "Alliteration", level: "GCSE Core", example: '"Peter Piper picked..."' },
  { name: "Antithesis", level: "GCSE Higher", example: '"It was the best of times, it was the worst of times"' },
  { name: "Anaphora", level: "GCSE Higher", example: '"We shall fight on the beaches, we shall fight..."' },
  { name: "Chiasmus", level: "A-Level", example: '"Ask not what your country can do for you..."' },
  { name: "Semantic Field", level: "GCSE Higher", example: '"thick night", "dark", "black desires" — Macbeth\'s field of evil' },
];

export default function Students() {
  useSEO({
    title: "GCSE & A-Level English Revision - Free Rhetorical Devices Quiz",
    description: "Free revision for GCSE and A-Level English students. Master 210 rhetorical devices with interactive quizzes. Covers AQA, Edexcel, OCR specifications. Examples from Macbeth, Shakespeare, and set texts.",
    canonicalUrl: "https://www.witandword.co.uk/students",
    structuredData: studentStructuredData,
  });

  return (
    <div className="max-w-5xl mx-auto space-y-10 px-4 py-8">
      <Link href="/" className="inline-flex items-center text-primary hover:underline font-serif mb-4" data-testid="link-back-home">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Home
      </Link>

      <header className="text-center space-y-4 border-b border-stone-300 pb-8">
        <GraduationCap className="w-16 h-16 mx-auto text-primary" />
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">
          For Students
        </h1>
        <p className="text-lg text-muted-foreground font-serif max-w-2xl mx-auto">
          Master rhetorical devices for your GCSE and A-Level English exams
        </p>
      </header>

      <section className="space-y-6">
        <div className="bg-gradient-to-r from-primary/5 via-amber-50 to-primary/5 rounded-lg p-6 md:p-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <Target className="w-12 h-12 mx-auto text-primary" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">
              Boost Your Exam Grades
            </h2>
            <p className="font-serif text-stone-700 text-lg">
              Rhetorical devices are worth <strong>15-20 marks</strong> on your English Language Paper 2 
              and essential for top grades in Literature essays.
            </p>
            <p className="font-serif text-stone-600">
              Learn to identify and analyse figures like metaphor, antithesis, and anaphora — 
              the techniques examiners are looking for.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary flex items-center gap-2">
          <CheckCircle className="w-6 h-6" />
          Covers All Exam Boards
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {examBoards.map((board) => (
            <Card key={board.name} className="bg-card/50">
              <CardHeader className="pb-2">
                <CardTitle className="font-serif text-lg">{board.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {board.papers.map((paper) => (
                    <li key={paper} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      {paper}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary flex items-center gap-2">
          <BookOpen className="w-6 h-6" />
          Key Figures You'll Learn
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {keyFigures.map((figure) => (
            <Card key={figure.name} className="bg-card/50 hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif font-bold text-primary">{figure.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    figure.level === "GCSE Core" ? "bg-green-100 text-green-700" :
                    figure.level === "GCSE Higher" ? "bg-amber-100 text-amber-700" :
                    "bg-purple-100 text-purple-700"
                  }`}>
                    {figure.level}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground italic font-serif">
                  {figure.example}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="text-center text-muted-foreground font-serif">
          ...plus 200+ more figures across all difficulty levels
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary flex items-center gap-2">
          <Sparkles className="w-6 h-6" />
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-card/50 text-center">
            <CardHeader>
              <Brain className="w-10 h-10 mx-auto text-primary mb-2" />
              <CardTitle className="font-serif">Learn</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="font-serif">
                Study definitions and examples from Shakespeare, Dickens, and your set texts
              </CardDescription>
            </CardContent>
          </Card>
          <Card className="bg-card/50 text-center">
            <CardHeader>
              <Zap className="w-10 h-10 mx-auto text-primary mb-2" />
              <CardTitle className="font-serif">Quiz</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="font-serif">
                Test yourself with interactive quizzes that adapt to your level
              </CardDescription>
            </CardContent>
          </Card>
          <Card className="bg-card/50 text-center">
            <CardHeader>
              <Trophy className="w-10 h-10 mx-auto text-primary mb-2" />
              <CardTitle className="font-serif">Master</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="font-serif">
                Track your progress and use spaced repetition to remember figures long-term
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary flex items-center gap-2">
          <Star className="w-6 h-6" />
          Examples From Your Set Texts
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="bg-gradient-to-br from-red-50 to-stone-50 border-red-200">
            <CardHeader className="pb-2">
              <CardTitle className="font-serif">Macbeth</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-stone-700 font-serif space-y-2">
              <p className="italic">"Is this a dagger which I see before me?"</p>
              <p>Explore rhetorical questions, imagery, and semantic fields of blood and darkness</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-blue-50 to-stone-50 border-blue-200">
            <CardHeader className="pb-2">
              <CardTitle className="font-serif">Romeo & Juliet</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-stone-700 font-serif space-y-2">
              <p className="italic">"But soft, what light through yonder window breaks?"</p>
              <p>Discover metaphor, oxymoron, and antithesis in Shakespeare's famous tragedy</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-amber-50 to-stone-50 border-amber-200">
            <CardHeader className="pb-2">
              <CardTitle className="font-serif">A Christmas Carol</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-stone-700 font-serif space-y-2">
              <p className="italic">"Oh! But he was a tight-fisted hand at the grindstone, Scrooge!"</p>
              <p>Learn how Dickens uses lists, repetition, and personification for effect</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-50 to-stone-50 border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="font-serif">The Great Gatsby</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-stone-700 font-serif space-y-2">
              <p className="italic">"So we beat on, boats against the current..."</p>
              <p>Analyse Fitzgerald's use of metaphor, symbolism, and pathetic fallacy</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <div className="bg-gradient-to-r from-primary/10 via-amber-50 to-primary/10 rounded-lg p-8 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-primary">
          Start Revising for Free
        </h2>
        <p className="text-muted-foreground font-serif max-w-xl mx-auto">
          Access 49 essential figures completely free. Upgrade for the full 210 figures, 
          unlimited quizzes, and spaced repetition to remember everything for your exams.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link href="/figures">
            <Button size="lg" className="font-serif bg-primary hover:bg-primary/90" data-testid="button-start-learning">
              <BookOpen className="w-5 h-5 mr-2" />
              Start Learning Free
            </Button>
          </Link>
          <Link href="/upgrade">
            <Button size="lg" variant="outline" className="font-serif" data-testid="button-view-premium">
              <Trophy className="w-5 h-5 mr-2" />
              View Premium Features
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
