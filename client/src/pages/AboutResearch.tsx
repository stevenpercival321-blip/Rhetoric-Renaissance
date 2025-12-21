import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, ScrollText, Users, CheckCircle, ExternalLink, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";

export default function AboutResearch() {
  useSEO({
    title: "About Our Research - The Garden of Eloquence",
    description: "Learn about our methodology and sources for The Garden of Eloquence. Our definitions are derived from Renaissance primary texts and cross-referenced with modern rhetorical scholarship.",
    canonicalUrl: "https://www.witandword.co.uk/about-research",
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 px-4 py-8">
      <Link href="/" className="inline-flex items-center text-primary hover:underline font-serif mb-4" data-testid="link-back-home">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Home
      </Link>

      <header className="text-center space-y-4 border-b border-stone-300 pb-8">
        <BookOpen className="w-16 h-16 mx-auto text-primary" />
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">
          About Our Research
        </h1>
        <p className="text-lg text-muted-foreground font-serif max-w-2xl mx-auto">
          How we compiled and verified over 190 rhetorical figures for The Garden of Eloquence
        </p>
      </header>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary">Our Methodology</h2>
        
        <Card className="bg-paper/60 border-stone-300">
          <CardContent className="p-6 space-y-4">
            <p className="font-serif text-stone-700">
              The Garden of Eloquence presents rhetorical figures derived from <strong>primary Renaissance sources</strong>, 
              cross-referenced with <strong>modern rhetorical scholarship</strong>. Our goal is to make these classical 
              devices accessible to modern learners while maintaining scholarly accuracy.
            </p>
            <p className="font-serif text-stone-700">
              Each figure has been researched using a consistent methodology:
            </p>
            <ol className="list-decimal list-inside space-y-2 font-serif text-stone-700 ml-4">
              <li>Identification in primary Renaissance texts (Peacham, Puttenham, Sherry)</li>
              <li>Cross-referencing with classical sources where applicable (Quintilian, Cicero)</li>
              <li>Definition synthesis from multiple scholarly sources</li>
              <li>Example selection from canonical literary works (Shakespeare, the Bible, classical literature)</li>
              <li>Categorisation according to classical rhetorical taxonomy</li>
            </ol>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary">Primary Sources</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-br from-amber-50 to-stone-50 border-amber-200">
            <CardHeader>
              <ScrollText className="w-8 h-8 text-amber-700 mb-2" />
              <CardTitle className="font-serif text-lg">Henry Peacham</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="font-serif text-stone-700 font-semibold">
                The Garden of Eloquence (1577, revised 1593)
              </p>
              <p className="font-serif text-stone-600 text-sm">
                Our primary source. Peacham's comprehensive catalogue of rhetorical figures was one of the first 
                English-language rhetoric handbooks. C.S. Lewis called it "probably the best" of Elizabethan 
                rhetoric books.
              </p>
              <a 
                href="https://archive.org/details/bim_early-english-books-1475-1640_the-garden-of-eloquence-_peacham-henry-the-elde_1577" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-primary hover:underline text-sm font-serif"
              >
                View on Internet Archive <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-stone-50 to-amber-50 border-stone-200">
            <CardHeader>
              <ScrollText className="w-8 h-8 text-primary mb-2" />
              <CardTitle className="font-serif text-lg">George Puttenham</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="font-serif text-stone-700 font-semibold">
                The Arte of English Poesie (1589)
              </p>
              <p className="font-serif text-stone-600 text-sm">
                A complementary Tudor source that provides English names for Greek and Latin figures, 
                making classical rhetoric accessible to vernacular readers.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-stone-50 to-amber-50 border-stone-200">
            <CardHeader>
              <ScrollText className="w-8 h-8 text-primary mb-2" />
              <CardTitle className="font-serif text-lg">Richard Sherry</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="font-serif text-stone-700 font-semibold">
                A Treatise of Schemes and Tropes (1550)
              </p>
              <p className="font-serif text-stone-600 text-sm">
                An earlier English rhetoric that influenced Peacham's work. Provides foundational 
                definitions and classifications of rhetorical devices.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-50 to-stone-50 border-amber-200">
            <CardHeader>
              <ScrollText className="w-8 h-8 text-amber-700 mb-2" />
              <CardTitle className="font-serif text-lg">Quintilian</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="font-serif text-stone-700 font-semibold">
                Institutio Oratoria (c. 95 AD)
              </p>
              <p className="font-serif text-stone-600 text-sm">
                The foundational Roman treatise on rhetoric and education. Quintilian's systematic 
                classification of figures influenced all subsequent rhetorical handbooks, including 
                the Tudor sources we draw upon.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary">Modern Scholarly References</h2>
        
        <Card className="bg-paper/60 border-stone-300">
          <CardContent className="p-6">
            <p className="font-serif text-stone-600 text-sm mb-4 italic">Directly cited in our figure definitions:</p>
            <ul className="space-y-4 font-serif text-stone-700">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <strong>A Handlist of Rhetorical Terms</strong> — Richard Lanham (2nd ed., 1991)
                  <p className="text-sm text-stone-500">Standard reference work for rhetorical terminology, cited throughout our definitions</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <strong>Classical Rhetoric for the Modern Student</strong> — Edward P.J. Corbett (4th ed., 1999)
                  <p className="text-sm text-stone-500">Foundational textbook connecting classical rhetoric to modern application</p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-stone-50/50 border-stone-200">
          <CardContent className="p-6">
            <p className="font-serif text-stone-600 text-sm mb-4 italic">Additional works consulted during research:</p>
            <ul className="space-y-4 font-serif text-stone-700">
              <li className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-stone-400 mt-0.5 flex-shrink-0" />
                <div>
                  <strong>Silva Rhetoricae</strong> — Dr. Gideon Burton, Brigham Young University
                  <p className="text-sm text-stone-500">Comprehensive online rhetoric resource for cross-referencing definitions</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-stone-400 mt-0.5 flex-shrink-0" />
                <div>
                  <strong>Shakespeare's Use of the Arts of Language</strong> — Sister Miriam Joseph (1947)
                  <p className="text-sm text-stone-500">Definitive study informing our selection of Shakespearean examples</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-stone-400 mt-0.5 flex-shrink-0" />
                <div>
                  <strong>Epitome Troporum ac Schematum</strong> — Johannes Susenbrotus (1540)
                  <p className="text-sm text-stone-500">Latin schoolbook that influenced Peacham's categorisation system</p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary">Editorial Standards</h2>
        
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-card/50 backdrop-blur border-stone-300 text-center p-6">
            <BookOpen className="w-10 h-10 mx-auto text-primary mb-3" />
            <h3 className="font-serif font-semibold mb-2">Primary Source Verification</h3>
            <p className="text-sm text-stone-600 font-serif">
              Every figure is traced to its earliest recorded usage in rhetorical literature
            </p>
          </Card>
          
          <Card className="bg-card/50 backdrop-blur border-stone-300 text-center p-6">
            <Users className="w-10 h-10 mx-auto text-primary mb-3" />
            <h3 className="font-serif font-semibold mb-2">Literary Examples</h3>
            <p className="text-sm text-stone-600 font-serif">
              Examples drawn from canonical works with verified citations
            </p>
          </Card>
          
          <Card className="bg-card/50 backdrop-blur border-stone-300 text-center p-6">
            <CheckCircle className="w-10 h-10 mx-auto text-primary mb-3" />
            <h3 className="font-serif font-semibold mb-2">Continuous Review</h3>
            <p className="text-sm text-stone-600 font-serif">
              Content is regularly reviewed against scholarly sources for accuracy
            </p>
          </Card>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary">A Note on Overlapping Figures</h2>
        
        <Card className="bg-paper/60 border-stone-300">
          <CardContent className="p-6 space-y-4">
            <p className="font-serif text-stone-700">
              Classical rhetoric is not a system of neat, separate boxes. Many of the finest passages in literature 
              employ several figures simultaneously—a single sentence might contain metaphor, anaphora, and antithesis 
              working in concert to achieve its effect.
            </p>
            <p className="font-serif text-stone-700">
              Consider Mark Antony's famous line: <em>"Friends, Romans, countrymen, lend me your ears."</em> This 
              demonstrates <strong>synecdoche</strong> (ears standing for attention), <strong>tricolon</strong> (the 
              three-part address), and <strong>apostrophe</strong> (directly addressing the crowd). Shakespeare layers 
              these devices deliberately, each reinforcing the others.
            </p>
            <p className="font-serif text-stone-700">
              Or take Churchill's <em>"We shall fight on the beaches, we shall fight on the landing grounds, we shall 
              fight in the fields..."</em> This is primarily catalogued under <strong>anaphora</strong> (the repeated 
              "we shall fight"), but it also exemplifies <strong>climax</strong> (building intensity) and 
              <strong>pathopoeia</strong> (arousing determination and defiance).
            </p>
            <p className="font-serif text-stone-700">
              We have done our best to place each quotation under the figure it most prominently illustrates. However, 
              with over 190 figures and hundreds of examples, the occasional misattribution is inevitable. If you spot 
              a glaring error or believe a quote would be better placed elsewhere, please do let us know. We welcome 
              corrections from fellow scholars of eloquence.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="bg-gradient-to-r from-primary/5 via-amber-50 to-primary/5 rounded-lg p-8 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-primary">
          Questions or Corrections?
        </h2>
        <p className="font-serif text-stone-700 max-w-2xl mx-auto">
          We welcome feedback from scholars, educators, and enthusiasts. If you notice any errors 
          or have suggestions for improving our content, please contact us.
        </p>
        <p className="text-sm text-muted-foreground font-serif">
          Contact: research@witandword.co.uk
        </p>
      </section>
    </div>
  );
}
