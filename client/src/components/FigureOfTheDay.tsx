import { useMemo, useCallback } from "react";
import { figures } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sunrise, BookOpen, Quote, ArrowRight, Download } from "lucide-react";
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

  const downloadImage = useCallback(async () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size (Facebook recommended: 1200x630 for link shares)
    canvas.width = 1200;
    canvas.height = 630;

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#fffbeb");
    gradient.addColorStop(1, "#fff7ed");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Decorative border
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    // Header
    ctx.fillStyle = "#92400e";
    ctx.font = "bold 28px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("✧ Figure of the Day ✧", canvas.width / 2, 80);

    // Figure name
    ctx.fillStyle = "#1c1917";
    ctx.font = "bold 56px Georgia, serif";
    ctx.fillText(figure.name.toUpperCase(), canvas.width / 2, 160);

    // Pronunciation
    ctx.fillStyle = "#78716c";
    ctx.font = "italic 24px Georgia, serif";
    ctx.fillText(`(${figure.pronunciation})`, canvas.width / 2, 200);

    // Definition - word wrap
    ctx.fillStyle = "#44403c";
    ctx.font = "26px Georgia, serif";
    const defWords = figure.definition.split(" ");
    let defLine = "";
    let defY = 260;
    const maxWidth = 1000;

    for (const word of defWords) {
      const testLine = defLine + word + " ";
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && defLine !== "") {
        ctx.fillText(defLine.trim(), canvas.width / 2, defY);
        defLine = word + " ";
        defY += 36;
      } else {
        defLine = testLine;
      }
    }
    ctx.fillText(defLine.trim(), canvas.width / 2, defY);

    // Quote box
    const quoteBoxY = defY + 50;
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.fillRect(80, quoteBoxY, canvas.width - 160, 150);
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 2;
    ctx.strokeRect(80, quoteBoxY, canvas.width - 160, 150);

    // Quote text
    ctx.fillStyle = "#57534e";
    ctx.font = "italic 28px Georgia, serif";
    const quoteText = `"${figure.example}"`;
    const quoteWords = quoteText.split(" ");
    let quoteLine = "";
    let quoteY = quoteBoxY + 50;

    for (const word of quoteWords) {
      const testLine = quoteLine + word + " ";
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth - 80 && quoteLine !== "") {
        ctx.fillText(quoteLine.trim(), canvas.width / 2, quoteY);
        quoteLine = word + " ";
        quoteY += 36;
      } else {
        quoteLine = testLine;
      }
    }
    ctx.fillText(quoteLine.trim(), canvas.width / 2, quoteY);

    // Source
    ctx.fillStyle = "#78716c";
    ctx.font = "22px Georgia, serif";
    ctx.fillText(`— ${figure.exampleSource}`, canvas.width / 2, quoteBoxY + 130);

    // Footer
    ctx.fillStyle = "#92400e";
    ctx.font = "bold 22px Georgia, serif";
    ctx.fillText("www.witandword.co.uk", canvas.width / 2, canvas.height - 50);

    // Hashtags
    ctx.fillStyle = "#a8a29e";
    ctx.font = "18px Arial, sans-serif";
    ctx.fillText("#Rhetoric  #FigureOfSpeech  #GardenOfEloquence  #EnglishTeacher", canvas.width / 2, canvas.height - 25);

    // Download
    const link = document.createElement("a");
    link.download = `figure-of-the-day-${figure.name.toLowerCase().replace(/\s+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, [figure]);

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
          <div className="flex items-center gap-2">
            {figure.examLevel && (
              <Badge 
                variant="outline" 
                className={`text-xs ${
                  figure.examLevel === 'GCSE Core' ? 'bg-green-100 text-green-800 border-green-200' :
                  figure.examLevel === 'GCSE Higher' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                  figure.examLevel === 'A-Level' ? 'bg-purple-100 text-purple-800 border-purple-200' :
                  'bg-stone-100 text-stone-600 border-stone-200'
                }`}
              >
                {figure.examLevel}
              </Badge>
            )}
            <Badge variant="outline" className="bg-amber-100 text-amber-700 border-amber-300">
              {figure.difficulty}
            </Badge>
          </div>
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
          <Badge variant="outline" className="bg-stone-100 text-stone-600 border-stone-300 text-xs mt-2">
            {figure.category}
          </Badge>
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

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <Link href={`/figure/${figure.id}`}>
            <span className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 font-serif cursor-pointer" data-testid="link-learn-more-figure-of-day">
              Learn more <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={downloadImage}
              className="font-serif"
              data-testid="button-download-figure"
              title="Download image"
            >
              <Download className="w-4 h-4" />
            </Button>
            <SocialShare 
              title={`Figure of the Day: ${figure.name}`}
              text={`"${figure.example}" — ${figure.exampleSource}\n\nToday's rhetorical figure: ${figure.name} (${figure.definition.slice(0, 80)}...)`}
              url={`https://www.witandword.co.uk/figure/${figure.id}`}
              hashtags={["FigureOfTheDay", "Rhetoric", "Shakespeare", "GardenOfEloquence"]}
              variant="default"
              size="sm"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
