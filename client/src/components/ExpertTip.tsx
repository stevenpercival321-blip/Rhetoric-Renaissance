import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import { useMemo } from "react";

interface ExpertTipData {
  quote: string;
  author: string;
  source: string;
}

const expertTips: ExpertTipData[] = [
  {
    quote: "The greatest thing by far is to be a master of metaphor; it is the one thing that cannot be learned from others.",
    author: "Aristotle",
    source: "Poetics, Part XXII"
  },
  {
    quote: "It is not enough to know what we ought to say; we must also say it as we ought.",
    author: "Aristotle",
    source: "Rhetoric, Book III"
  },
  {
    quote: "The orator must be a good man, skilled in speaking.",
    author: "Quintilian",
    source: "Institutio Oratoria, Book XII"
  },
  {
    quote: "To vary the style refreshes the reader and revives attention.",
    author: "Quintilian",
    source: "Institutio Oratoria"
  },
  {
    quote: "Brevity is the soul of wit.",
    author: "William Shakespeare",
    source: "Hamlet, Act II"
  },
  {
    quote: "Speak the speech, I pray you, as I pronounced it to you, trippingly on the tongue.",
    author: "William Shakespeare",
    source: "Hamlet, Act III"
  },
  {
    quote: "Figures are as stars to give light, as cordials to comfort, as harmony to delight.",
    author: "Henry Peacham",
    source: "The Garden of Eloquence, 1593"
  },
  {
    quote: "The man furnished with knowledge and excellent speech hath been judged able to rule the world with counsel.",
    author: "Henry Peacham",
    source: "The Garden of Eloquence, 1593"
  },
  {
    quote: "Figures are martial instruments both of defence and invasion.",
    author: "Henry Peacham",
    source: "The Garden of Eloquence, 1593"
  },
  {
    quote: "True wit is nature to advantage dressed, what oft was thought, but ne'er so well expressed.",
    author: "Alexander Pope",
    source: "An Essay on Criticism, 1711"
  },
  {
    quote: "Language is the dress of thought.",
    author: "Samuel Johnson",
    source: "Lives of the Poets, 1781"
  },
  {
    quote: "The pen is mightier than the sword.",
    author: "Edward Bulwer-Lytton",
    source: "Richelieu, 1839"
  },
  {
    quote: "In the beginning was the Word.",
    author: "Gospel of John",
    source: "John 1:1"
  },
  {
    quote: "Let your speech be always with grace, seasoned with salt.",
    author: "St. Paul",
    source: "Colossians 4:6"
  },
  {
    quote: "Make every word tell.",
    author: "William Strunk Jr.",
    source: "The Elements of Style, 1918"
  },
  {
    quote: "Eloquence is the power to translate a truth into language perfectly intelligible to the person to whom you speak.",
    author: "Ralph Waldo Emerson",
    source: "Letters and Social Aims, 1876"
  },
  {
    quote: "Words are, of course, the most powerful drug used by mankind.",
    author: "Rudyard Kipling",
    source: "Speech, 1923"
  },
  {
    quote: "The difference between the almost right word and the right word is the difference between lightning bug and lightning.",
    author: "Mark Twain",
    source: "Letter to George Bainton, 1888"
  },
  {
    quote: "Rhetoric is the art of ruling the minds of men.",
    author: "Plato",
    source: "Phaedrus"
  },
  {
    quote: "Memory is the treasury and guardian of all things.",
    author: "Cicero",
    source: "De Oratore"
  },
  {
    quote: "All speech is vain and empty unless it be accompanied by action.",
    author: "Demosthenes",
    source: "Olynthiacs"
  },
  {
    quote: "He who wishes to persuade should put his trust not in the right argument, but in the right word.",
    author: "Joseph Conrad",
    source: "A Personal Record, 1912"
  },
  {
    quote: "To speak and to speak well are two things. A fool may talk, but a wise man speaks.",
    author: "Ben Jonson",
    source: "Timber, 1640"
  },
  {
    quote: "Read over your compositions, and wherever you meet with a passage which you think is particularly fine, strike it out.",
    author: "Samuel Johnson",
    source: "Boswell's Life of Johnson"
  },
  {
    quote: "One ought to speak not merely to be understood, but so that one cannot possibly be misunderstood.",
    author: "Quintilian",
    source: "Institutio Oratoria, Book VIII"
  }
];

interface ExpertTipProps {
  className?: string;
}

export default function ExpertTip({ className = "" }: ExpertTipProps) {
  const tip = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * expertTips.length);
    return expertTips[randomIndex];
  }, []);

  return (
    <Card className={`bg-gradient-to-r from-amber-50/80 via-paper to-amber-50/80 border-amber-200/40 ${className}`} data-testid="card-expert-tip">
      <CardContent className="py-4 px-5">
        <div className="flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs uppercase tracking-wider text-amber-600 font-semibold mb-1">Expert Tip</p>
            <blockquote className="font-serif italic text-stone-700 text-sm leading-relaxed">
              "{tip.quote}"
            </blockquote>
            <p className="text-xs text-muted-foreground mt-2 font-serif">
              — {tip.author} <span className="text-stone-400">({tip.source})</span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
