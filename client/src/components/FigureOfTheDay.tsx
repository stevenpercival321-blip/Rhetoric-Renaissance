import { useMemo } from "react";
import { figures } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sunrise, BookOpen, Quote, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import SocialShare from "./SocialShare";

function getDailyFigure() {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 
    (1000 * 60 * 60 * 24)
  );
  const index = dayOfYear % figures.length;
  return figures[index];
}

export default function FigureOfTheDay() {
  const figure = useMemo(() => getDailyFigure(), []);

  return (
    <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sunrise className="w-5 h-5 text-amber-600" />
            <CardTitle className="font-serif text-lg text-amber-800">
              Figure of the Day
            </CardTitle>
          </div>
          <Badge variant="outline" className="bg-amber-100 text-amber-700 border-amber-300">
            {figure.difficulty}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Link href={`/figure/${figure.id}`}>
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary hover:text-primary/80 transition-colors cursor-pointer" data-testid="text-figure-of-day-name">
              {figure.name}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground font-serif italic mt-1">
            ({figure.pronunciation})
          </p>
        </div>

        <p className="text-base font-serif text-foreground leading-relaxed" data-testid="text-figure-of-day-definition">
          {figure.definition}
        </p>

        <div className="bg-white/60 rounded-lg p-4 border border-amber-100">
          <div className="flex items-start gap-2">
            <Quote className="w-4 h-4 text-amber-600 mt-1 flex-shrink-0" />
            <div>
              <blockquote className="font-serif italic text-stone-700">
                "{figure.example}"
              </blockquote>
              <p className="text-sm text-muted-foreground mt-2 text-right">
                — {figure.exampleSource}
              </p>
            </div>
          </div>
        </div>

        {figure.additionalExamples && figure.additionalExamples.length > 0 && (
          <div className="bg-stone-50 rounded-lg p-4 border border-stone-200">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-stone-600" />
              <span className="text-xs font-medium text-stone-600 uppercase tracking-wide">
                More Examples
              </span>
            </div>
            <blockquote className="text-sm font-serif italic text-stone-700">
              "{figure.additionalExamples[0].text}"
            </blockquote>
            <p className="text-xs text-muted-foreground mt-1 text-right">
              — {figure.additionalExamples[0].source}
            </p>
          </div>
        )}

        <div className="flex justify-between items-center pt-2">
          <span className="text-xs text-muted-foreground font-serif">
            Category: {figure.category}
          </span>
          <div className="flex items-center gap-3">
            <SocialShare 
              title={`Figure of the Day: ${figure.name}`}
              text={`"${figure.example}" — ${figure.exampleSource}\n\nToday's rhetorical figure: ${figure.name} (${figure.definition.slice(0, 80)}...)`}
              url={`https://www.witandword.co.uk/figure/${figure.id}`}
              hashtags={["FigureOfTheDay", "Rhetoric", "Shakespeare", "GardenOfEloquence"]}
              variant="default"
              size="sm"
            />
            <Link href={`/figure/${figure.id}`}>
              <span className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 font-serif cursor-pointer" data-testid="link-learn-more-figure-of-day">
                Learn more <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
