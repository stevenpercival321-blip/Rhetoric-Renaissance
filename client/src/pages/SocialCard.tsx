import { useMemo } from "react";
import { figures } from "@/lib/data";
import { Feather, BookOpen } from "lucide-react";

function getDailyFigure() {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 
    (1000 * 60 * 60 * 24)
  );
  const index = dayOfYear % figures.length;
  return figures[index];
}

function formatDate() {
  const today = new Date();
  return today.toLocaleDateString('en-GB', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });
}

export default function SocialCard() {
  const figure = useMemo(() => getDailyFigure(), []);
  const dateStr = useMemo(() => formatDate(), []);

  return (
    <div className="min-h-screen bg-stone-100 py-8">
      <div className="text-center mb-6 px-4">
        <h1 className="text-2xl font-serif text-stone-800 mb-2">Figure of the Day - Social Card</h1>
        <p className="text-stone-600 mb-2">Use your screenshot tool to save this image:</p>
        <p className="text-sm text-stone-500">
          <strong>Windows:</strong> Win+Shift+S &nbsp;|&nbsp; <strong>Mac:</strong> Cmd+Shift+4
        </p>
      </div>
      
      <div className="flex justify-center px-4">
        <div 
          className="overflow-auto border border-stone-300 rounded-lg shadow-lg"
          style={{ maxWidth: '100%', maxHeight: '70vh' }}
        >
          <div 
            className="w-[1080px] h-[1080px] bg-gradient-to-br from-amber-50 via-stone-50 to-orange-50 flex flex-col relative overflow-hidden shrink-0"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            <div className="absolute inset-4 border-2 border-amber-700/30 rounded-sm pointer-events-none" />
            <div className="absolute inset-6 border border-amber-600/20 rounded-sm pointer-events-none" />
            
            <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-amber-700/40" />
            <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-amber-700/40" />
            <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-amber-700/40" />
            <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-amber-700/40" />

            <div className="pt-16 px-16 text-center">
              <div className="flex items-center justify-center gap-3 mb-2">
                <Feather className="w-8 h-8 text-amber-700" />
                <span className="text-xl tracking-[0.3em] uppercase text-amber-800 font-medium">
                  Figure of the Day
                </span>
                <Feather className="w-8 h-8 text-amber-700 transform scale-x-[-1]" />
              </div>
              <p className="text-sm text-stone-500 tracking-wider">{dateStr}</p>
            </div>

            <div className="flex-1 flex flex-col justify-center px-20 py-8">
              <div className="text-center mb-8">
                <h2 className="text-7xl font-bold text-stone-800 mb-4 tracking-tight">
                  {figure.name}
                </h2>
                <p className="text-2xl text-stone-500 italic">
                  ({figure.pronunciation})
                </p>
              </div>

              <div className="text-center mb-10">
                <p className="text-3xl text-stone-700 leading-relaxed max-w-3xl mx-auto">
                  {figure.definition.split('.')[0]}.
                </p>
              </div>

              <div className="flex items-center justify-center gap-4 mb-10">
                <div className="h-px w-24 bg-amber-600/40" />
                <BookOpen className="w-6 h-6 text-amber-700" />
                <div className="h-px w-24 bg-amber-600/40" />
              </div>

              <div className="text-center px-8">
                <blockquote className="text-2xl italic text-stone-600 leading-relaxed mb-4 max-w-3xl mx-auto">
                  "{figure.example}"
                </blockquote>
                <p className="text-lg text-stone-500">
                  — {figure.exampleSource}
                </p>
              </div>
            </div>

            <div className="pb-12 px-16">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm uppercase tracking-widest text-amber-700">
                    {figure.category}
                  </span>
                  <span className="text-stone-400">•</span>
                  <span className="text-sm uppercase tracking-widest text-amber-700">
                    {figure.difficulty}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-stone-700 tracking-wide">
                    Wit & Word
                  </p>
                  <p className="text-sm text-stone-500">www.witandword.co.uk</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <p className="text-sm text-stone-500 mt-4 text-center px-4">
        Scroll to see the full card, then use your screenshot tool to capture it.
      </p>
    </div>
  );
}
