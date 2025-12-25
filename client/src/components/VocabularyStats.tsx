import { useMemo } from "react";
import { figures } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookText, Quote, Hash } from "lucide-react";

function extractWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 0);
}

export default function VocabularyStats() {
  const stats = useMemo(() => {
    const allWords: string[] = [];
    let totalQuotes = 0;
    
    figures.forEach(figure => {
      if (figure.example) {
        allWords.push(...extractWords(figure.example));
        totalQuotes++;
      }
      
      if (figure.additionalExamples) {
        figure.additionalExamples.forEach(ex => {
          allWords.push(...extractWords(ex.text));
          totalQuotes++;
        });
      }
    });
    
    const uniqueWords = new Set(allWords);
    
    return {
      totalFigures: figures.length,
      totalQuotes,
      totalWords: allWords.length,
      uniqueWords: uniqueWords.size,
    };
  }, []);

  return (
    <Card className="bg-gradient-to-br from-stone-50 to-amber-50 border-stone-200" data-testid="card-vocabulary-stats">
      <CardHeader className="pb-2">
        <CardTitle className="font-serif text-lg text-stone-800 flex items-center gap-2">
          <BookText className="w-5 h-5 text-primary" />
          Garden Statistics
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-white/50 rounded-lg">
            <div className="text-2xl font-bold text-primary" data-testid="stat-total-figures">{stats.totalFigures}</div>
            <div className="text-xs text-stone-600 font-serif">Rhetorical Figures</div>
          </div>
          <div className="text-center p-3 bg-white/50 rounded-lg">
            <div className="text-2xl font-bold text-amber-700" data-testid="stat-total-quotes">{stats.totalQuotes}</div>
            <div className="text-xs text-stone-600 font-serif flex items-center justify-center gap-1">
              <Quote className="w-3 h-3" /> Literary Examples
            </div>
          </div>
          <div className="text-center p-3 bg-white/50 rounded-lg">
            <div className="text-2xl font-bold text-stone-700" data-testid="stat-total-words">{stats.totalWords.toLocaleString()}</div>
            <div className="text-xs text-stone-600 font-serif">Total Words</div>
          </div>
          <div className="text-center p-3 bg-white/50 rounded-lg">
            <div className="text-2xl font-bold text-green-700" data-testid="stat-unique-words">{stats.uniqueWords.toLocaleString()}</div>
            <div className="text-xs text-stone-600 font-serif flex items-center justify-center gap-1">
              <Hash className="w-3 h-3" /> Unique Words
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
