import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Trophy, Scroll, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function QuizResult() {
  const [location] = useLocation();
  const params = new URLSearchParams(window.location.search);
  const score = parseInt(params.get("score") || "0");
  const total = parseInt(params.get("total") || "10");
  const difficulty = params.get("difficulty") || "Apprentice";
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;

  const rankLabel = pct === 100 ? "Master of Rhetoric"
    : pct >= 80 ? "Scholar of Rhetoric"
    : pct >= 60 ? "Apprentice Rhetorician"
    : "Rhetoric Student";

  const rankColour = pct === 100 ? "text-amber-600"
    : pct >= 80 ? "text-emerald-700"
    : pct >= 60 ? "text-stone-700"
    : "text-stone-500";

  const taunt = pct === 100
    ? "A perfect score. Think you can match it?"
    : pct >= 80
    ? "A strong result. Reckon you can do better?"
    : pct >= 60
    ? "Not bad — but can you top it?"
    : "Even a humble beginning outshines ignorance. Care to try?";

  return (
    <div className="min-h-screen bg-paper flex flex-col items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full text-center space-y-8"
      >
        <div className="space-y-1">
          <Scroll className="w-10 h-10 text-stone-400 mx-auto mb-4" />
          <p className="text-sm uppercase tracking-widest text-stone-500 font-serif">Garden of Eloquence</p>
          <h1 className="text-3xl font-serif font-bold text-stone-800">A challenge has been issued</h1>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm space-y-4">
          <p className="text-stone-500 text-sm font-serif">Someone scored</p>
          <div className="flex items-end justify-center gap-2">
            <span className="text-7xl font-bold text-stone-800 font-serif leading-none">{score}</span>
            <span className="text-3xl text-stone-400 font-serif mb-2">/ {total}</span>
          </div>
          <div className="space-y-1">
            <p className={`text-lg font-serif font-semibold ${rankColour}`}>{rankLabel}</p>
            <p className="text-sm text-stone-400 font-serif">{difficulty} difficulty</p>
          </div>
          <div className="pt-2 border-t border-stone-100">
            <p className="text-stone-600 font-serif italic text-sm">{taunt}</p>
          </div>
        </div>

        <div className="space-y-3">
          <Link href="/quiz">
            <Button className="w-full bg-stone-800 hover:bg-stone-700 text-white font-serif text-base py-6" data-testid="button-take-quiz">
              Take the Quiz <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link href="/figures">
            <Button variant="outline" className="w-full font-serif border-stone-300 text-stone-600" data-testid="button-browse-figures">
              Browse all 210 rhetorical figures
            </Button>
          </Link>
        </div>

        <p className="text-xs text-stone-400 font-serif">
          Wit & Word — 210 rhetorical figures from Henry Peacham's Garden of Eloquence (1577)
        </p>
      </motion.div>
    </div>
  );
}
