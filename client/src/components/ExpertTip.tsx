import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import { useMemo } from "react";

interface ExpertTipData {
  quote: string;
  author: string;
  era: string;
}

const expertTips: ExpertTipData[] = [
  {
    quote: "The secret of eloquence is to find the argument that moves the heart.",
    author: "Aristotle",
    era: "384–322 BC"
  },
  {
    quote: "The soul is dyed the color of its thoughts. Speak with intention.",
    author: "Marcus Aurelius",
    era: "121–180 AD"
  },
  {
    quote: "To be a master of metaphor is the greatest thing by far.",
    author: "Aristotle",
    era: "384–322 BC"
  },
  {
    quote: "It is not enough to know what we ought to say; we must also say it as we ought.",
    author: "Aristotle",
    era: "384–322 BC"
  },
  {
    quote: "The orator must be a good man, skilled in speaking.",
    author: "Quintilian",
    era: "35–100 AD"
  },
  {
    quote: "Brevity is the soul of wit.",
    author: "William Shakespeare",
    era: "1564–1616"
  },
  {
    quote: "Repetition is the mother of memory, the father of action, and the architect of accomplishment.",
    author: "Zig Ziglar",
    era: "Modern"
  },
  {
    quote: "Figures are the flowers of rhetoric; without them, language is bare.",
    author: "Henry Peacham",
    era: "1546–1634"
  },
  {
    quote: "Eloquence is painted thought.",
    author: "Blaise Pascal",
    era: "1623–1662"
  },
  {
    quote: "The wise speak because they have something to say; fools because they have to say something.",
    author: "Plato",
    era: "428–348 BC"
  },
  {
    quote: "Language is the dress of thought.",
    author: "Samuel Johnson",
    era: "1709–1784"
  },
  {
    quote: "Let your speech be always with grace, seasoned with salt.",
    author: "Colossians 4:6",
    era: "Biblical"
  },
  {
    quote: "The pen is mightier than the sword.",
    author: "Edward Bulwer-Lytton",
    era: "1803–1873"
  },
  {
    quote: "All speech is a hazard; so is silence.",
    author: "Cicero",
    era: "106–43 BC"
  },
  {
    quote: "Rhetoric is the art of ruling the minds of men.",
    author: "Plato",
    era: "428–348 BC"
  },
  {
    quote: "To vary the style refreshes the reader and revives attention.",
    author: "Quintilian",
    era: "35–100 AD"
  },
  {
    quote: "Words have a longer life than deeds.",
    author: "Pindar",
    era: "518–438 BC"
  },
  {
    quote: "A figure is a form of speech artfully varied from common usage.",
    author: "George Puttenham",
    era: "1529–1590"
  },
  {
    quote: "The greatest power of speech is the ability to transform the listener.",
    author: "Isocrates",
    era: "436–338 BC"
  },
  {
    quote: "Be not the slave of words.",
    author: "Thomas Carlyle",
    era: "1795–1881"
  },
  {
    quote: "In the beginning was the Word.",
    author: "John 1:1",
    era: "Biblical"
  },
  {
    quote: "Speak the speech, I pray you, as I pronounced it to you, trippingly on the tongue.",
    author: "William Shakespeare",
    era: "Hamlet, 1600"
  },
  {
    quote: "True wit is nature to advantage dressed, what oft was thought, but ne'er so well expressed.",
    author: "Alexander Pope",
    era: "1688–1744"
  },
  {
    quote: "Make every word tell.",
    author: "William Strunk Jr.",
    era: "1869–1946"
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
              — {tip.author} <span className="text-stone-400">({tip.era})</span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
