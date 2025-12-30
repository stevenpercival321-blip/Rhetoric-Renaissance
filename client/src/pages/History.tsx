import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Scroll, BookOpen, ArrowRight, Quote, GraduationCap, Sparkles } from "lucide-react";

export default function History() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 py-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">
          The History of Rhetoric
        </h1>
        <p className="text-xl text-muted-foreground font-serif max-w-2xl mx-auto">
          From the law courts of ancient Syracuse to the stages of Elizabethan England, 
          the art of persuasion has shaped human thought for over two millennia.
        </p>
      </div>

      <Card className="bg-amber-50/50 border-amber-200">
        <CardContent className="py-8 px-6">
          <div className="flex gap-4">
            <Quote className="w-10 h-10 text-amber-600 flex-shrink-0" />
            <blockquote className="space-y-2">
              <p className="text-xl font-serif italic text-stone-700">
                "The greatest thing by far is to be a master of metaphor. It is the one thing that cannot be learnt from others; 
                and it is also a sign of genius, since a good metaphor implies an intuitive perception of the similarity in dissimilars."
              </p>
              <footer className="text-muted-foreground font-serif">
                — Aristotle, <cite>Poetics</cite>, c. 335 BCE
              </footer>
            </blockquote>
          </div>
        </CardContent>
      </Card>

      <section className="space-y-6">
        <h2 className="text-3xl font-serif font-bold text-primary">Origins in Ancient Greece</h2>
        <div className="prose prose-stone max-w-none font-serif text-lg leading-relaxed space-y-4">
          <p>
            Rhetoric was born of necessity. In 5th century BCE Syracuse, after the fall of tyrants, 
            citizens found themselves in courts fighting to reclaim property seized during the tyranny. 
            With no lawyers to speak for them, ordinary people needed to argue their own cases persuasively.
          </p>
          <p>
            <strong>Corax and Tisias</strong>, often credited as the founders of rhetoric, developed the first 
            systematic methods for constructing persuasive arguments. Their student Gorgias of Leontini 
            brought these techniques to Athens, where rhetoric became central to democratic life.
          </p>
          <p>
            In a society where decisions were made by citizen assemblies and juries of hundreds, 
            the ability to speak persuasively was not merely useful—it was essential for political survival 
            and civic participation.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-serif font-bold text-primary">The Great Rhetoricians</h2>
        
        <div className="grid gap-6">
          <Card className="bg-card/50 border-stone-200">
            <CardHeader>
              <CardTitle className="font-serif text-xl text-primary">Aristotle (384–322 BCE)</CardTitle>
            </CardHeader>
            <CardContent className="font-serif text-stone-700 space-y-3">
              <p>
                Aristotle transformed rhetoric from a collection of techniques into a systematic art. 
                His <em>Rhetoric</em> identified the three modes of persuasion that remain foundational today:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Ethos</strong> — persuasion through the speaker's character and credibility</li>
                <li><strong>Pathos</strong> — persuasion through emotional appeal to the audience</li>
                <li><strong>Logos</strong> — persuasion through logical argument and evidence</li>
              </ul>
              <p>
                He also catalogued the figures of speech and tropes that speakers use to adorn and 
                strengthen their arguments—the very devices explored in the Garden of Eloquence.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-stone-200">
            <CardHeader>
              <CardTitle className="font-serif text-xl text-primary">Cicero (106–43 BCE)</CardTitle>
            </CardHeader>
            <CardContent className="font-serif text-stone-700 space-y-3">
              <p>
                Rome's greatest orator, Cicero wielded rhetoric as both weapon and art. His speeches 
                against Catiline and Mark Antony remain masterpieces of persuasion, studied for their 
                structure, rhythm, and psychological insight.
              </p>
              <p>
                In works like <em>De Oratore</em> and <em>Orator</em>, Cicero argued that the ideal speaker 
                must combine philosophical wisdom with eloquent expression—a union he called the 
                "marriage of wisdom and eloquence."
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-stone-200">
            <CardHeader>
              <CardTitle className="font-serif text-xl text-primary">Quintilian (35–100 CE)</CardTitle>
            </CardHeader>
            <CardContent className="font-serif text-stone-700 space-y-3">
              <p>
                Quintilian's <em>Institutio Oratoria</em> (The Education of the Orator) was the 
                comprehensive textbook of classical rhetoric. Spanning twelve volumes, it covered 
                everything from early childhood education to advanced oratorical technique.
              </p>
              <p>
                His famous definition of the orator as <em>"vir bonus dicendi peritus"</em>—a good man 
                skilled in speaking—emphasised that true eloquence requires moral character. 
                This work would prove extraordinarily influential when rediscovered in the Renaissance.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-serif font-bold text-primary">The Medieval Eclipse</h2>
        <div className="prose prose-stone max-w-none font-serif text-lg leading-relaxed space-y-4">
          <p>
            With the fall of Rome, the civic contexts that had nurtured classical rhetoric largely 
            disappeared. The law courts, assemblies, and political debates that required persuasive 
            speaking gave way to feudal hierarchies where power flowed from birth and sword, not speech.
          </p>
          <p>
            Rhetoric survived, but in diminished form. It became one of the three subjects of the 
            <em>trivium</em>—grammar, logic, and rhetoric—taught in cathedral schools and early universities. 
            Yet its scope narrowed, often reduced to letter-writing (<em>ars dictaminis</em>) and 
            preaching (<em>ars praedicandi</em>).
          </p>
          <p>
            Many classical texts were lost or forgotten. Quintilian's complete <em>Institutio Oratoria</em> 
            vanished from view. Cicero's rhetorical works survived only partially. The rich tradition 
            of Greek rhetoric was known mainly through Latin summaries.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-serif font-bold text-primary">Renaissance Rediscovery</h2>
        <div className="prose prose-stone max-w-none font-serif text-lg leading-relaxed space-y-4">
          <p>
            In 1416, the Italian humanist Poggio Bracciolini made a discovery that would reshape 
            European education. In a dusty monastery at St. Gall, Switzerland, he found a complete 
            manuscript of Quintilian's <em>Institutio Oratoria</em>—the first complete copy seen in centuries.
          </p>
          <p>
            This rediscovery sparked a revolution. Humanist scholars like <strong>Erasmus of Rotterdam</strong> 
            championed the study of classical rhetoric as the key to cultivating wisdom, virtue, and 
            effective citizenship. His <em>De Copia</em> (1512) taught students to vary and amplify 
            their expression through rhetorical figures.
          </p>
          <p>
            The printing press spread these recovered texts across Europe. Rhetoric moved from 
            monastery libraries to grammar schools, where it became central to the education of 
            every gentleman, lawyer, clergyman, and statesman.
          </p>
        </div>
      </section>

      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="py-8 px-6">
          <div className="flex gap-4">
            <Quote className="w-10 h-10 text-primary flex-shrink-0" />
            <blockquote className="space-y-2">
              <p className="text-xl font-serif italic text-stone-700">
                "Balk logic with acquaintance that you have, and practice rhetoric in your common talk."
              </p>
              <footer className="text-muted-foreground font-serif">
                — William Shakespeare, <cite>The Taming of the Shrew</cite>, Act 1, Scene 1
              </footer>
            </blockquote>
          </div>
        </CardContent>
      </Card>

      <section className="space-y-6">
        <h2 className="text-3xl font-serif font-bold text-primary">Shakespeare's Rhetorical Education</h2>
        <div className="prose prose-stone max-w-none font-serif text-lg leading-relaxed space-y-4">
          <p>
            At the King's New School in Stratford-upon-Avon, the young William Shakespeare would have 
            spent his days immersed in rhetoric. The Elizabethan grammar school curriculum was 
            designed to produce eloquent speakers and writers, steeped in classical models.
          </p>
          <p>
            Students memorised and analysed speeches from Cicero. They practised <em>progymnasmata</em>—
            compositional exercises including fables, narratives, comparisons, and speeches in character. 
            They learned to identify and deploy the figures of speech catalogued in popular textbooks.
          </p>
          <p>
            One such textbook was <strong>Henry Peacham's <em>The Garden of Eloquence</em></strong>, 
            first published in 1577. Peacham systematically catalogued nearly 190 rhetorical figures, 
            providing definitions, examples, and guidance on their use. This "garden" of linguistic 
            flowers offered Tudor students a comprehensive toolkit for eloquent expression.
          </p>
          <p>
            The results speak for themselves. Shakespeare's plays overflow with rhetorical artistry—
            anaphora, antithesis, chiasmus, hendiadys, and dozens more devices woven into verse 
            and prose that has moved audiences for four centuries.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-serif font-bold text-primary">Why Rhetoric Matters Today</h2>
        <div className="prose prose-stone max-w-none font-serif text-lg leading-relaxed space-y-4">
          <p>
            In an age of social media, advertising, and political messaging, we are surrounded by 
            attempts to persuade. Understanding rhetoric gives us the tools to analyse these messages 
            critically—to see through manipulation and appreciate genuine eloquence.
          </p>
          <p>
            But rhetoric is not merely defensive. Whether writing an email, delivering a presentation, 
            or crafting a story, the figures of speech offer time-tested techniques for making 
            language memorable, moving, and effective.
          </p>
          <p>
            The orators of Athens, the statesmen of Rome, the poets of the Renaissance—all drew 
            from the same well of rhetorical knowledge. By studying these devices, we join a 
            conversation stretching back two and a half millennia.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-serif font-bold text-primary">The Cognitive Case for Rhetoric</h2>
        <div className="prose prose-stone max-w-none font-serif text-lg leading-relaxed space-y-4">
          <p>
            In recent decades, educational curricula have increasingly marginalised the formal study 
            of language and rhetoric in favour of standardised testing and narrow skills-based learning. 
            The consequences are becoming visible: <a href="https://www.sciencedirect.com/science/article/abs/pii/S0160289618302198" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">research published in <em>Intelligence</em></a> shows 
            vocabulary scores have declined across all educational levels since the 1970s, while 
            <a href="https://bsmknighterrant.org/2024/11/21/i-dont-know-what-that-means-students-vocabularies-are-dropping/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">teachers report</a> students 
            increasingly struggle to understand even basic academic vocabulary.
          </p>
          <p>
            Young people today communicate more than any previous generation—yet often struggle to 
            communicate <em>well</em>. Text messages, social media posts, and video clips favour brevity 
            over depth, reaction over reflection. The art of constructing a sustained, persuasive 
            argument has become almost foreign.
          </p>
          <p>
            Learning rhetorical figures addresses this gap directly. Mastering devices like antithesis, 
            chiasmus, and amplification is not merely about ornamental flourish—it is cognitive training 
            of the highest order. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4399337/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Research in neurocognitive poetics</a> demonstrates 
            that processing literary devices triggers enhanced neural activity—what scientists call 
            "foregrounding effects"—requiring non-automatic, deeper cognitive engagement:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Pattern Recognition</strong> — Identifying figures in texts builds the ability to recognise structures in language, mathematics, music, and beyond</li>
            <li><strong>Working Memory</strong> — Constructing complex sentences with embedded figures exercises and expands verbal working memory</li>
            <li><strong>Cognitive Flexibility</strong> — <a href="https://www.researchgate.net/publication/299499177_Executive_Functioning_and_Figurative_Language_Comprehension_in_Learning_Disabilities" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Research on executive function</a> shows that switching between rhetorical strategies develops mental adaptability</li>
            <li><strong>Neural Pathway Formation</strong> — <a href="https://chan.usc.edu/news/latest/new-study-first-to-show-figurative-language-comprehension-relies-upon-brains-motor-regions" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">USC brain imaging studies</a> show figurative language activates sensorimotor regions alongside language centres, creating richer neural connections</li>
          </ul>
          <p>
            Beyond cognitive benefits, rhetoric unlocks authentic self-expression. When students possess 
            a rich vocabulary of rhetorical devices, they gain the tools to articulate thoughts and 
            feelings that might otherwise remain unexpressed. The frustration of knowing what you mean 
            but not how to say it dissolves when you can reach for anaphora to build emphasis, or 
            antithesis to capture complexity. Rhetoric transforms passive consumers of language into 
            active creators—writers who can shape words to match the contours of their own experience.
          </p>
          <p>
            <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9025780/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Research on metalinguistic awareness</a>—the 
            ability to consciously reflect on and manipulate language—confirms that explicitly learning 
            rhetorical structures enhances general reasoning abilities. The Tudor students who memorised 
            Peacham's figures were not simply learning to write prettily; they were building minds 
            capable of complex thought.
          </p>
          <p>
            In an age of distraction, rhetoric offers something increasingly rare: training in sustained 
            attention, careful construction, and the patient craft of making meaning through words.
          </p>
        </div>
      </section>

      <div className="bg-gradient-to-r from-primary/10 via-amber-50 to-primary/10 rounded-lg p-8 text-center space-y-4">
        <Sparkles className="w-10 h-10 text-primary mx-auto" />
        <h3 className="text-2xl font-serif font-bold text-primary">
          Begin Your Journey Through the Garden
        </h3>
        <p className="text-muted-foreground font-serif max-w-xl mx-auto">
          Explore the rhetorical figures that shaped Shakespeare's language and discover 
          the art of eloquent expression for yourself.
        </p>
        <div className="flex flex-wrap gap-4 justify-center pt-2">
          <Link href="/figures">
            <Button size="lg" className="min-w-[200px] font-serif">
              <Scroll className="w-4 h-4 mr-2" />
              Explore the Figures
            </Button>
          </Link>
          <Link href="/learning">
            <Button size="lg" variant="outline" className="min-w-[200px] font-serif">
              <BookOpen className="w-4 h-4 mr-2" />
              How It Works
            </Button>
          </Link>
        </div>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary">Further Reading</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="bg-card/50">
            <CardContent className="py-4 font-serif text-sm space-y-2">
              <p className="font-medium">Classical Sources</p>
              <ul className="text-muted-foreground space-y-1">
                <li>Aristotle, <em>Rhetoric</em></li>
                <li>Cicero, <em>De Oratore</em></li>
                <li>Quintilian, <em>Institutio Oratoria</em></li>
              </ul>
            </CardContent>
          </Card>
          <Card className="bg-card/50">
            <CardContent className="py-4 font-serif text-sm space-y-2">
              <p className="font-medium">Renaissance & Modern</p>
              <ul className="text-muted-foreground space-y-1">
                <li>Erasmus, <em>De Copia</em> (1512)</li>
                <li>Henry Peacham, <em>The Garden of Eloquence</em> (1577)</li>
                <li>Sister Miriam Joseph, <em>Shakespeare's Use of the Arts of Language</em></li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
