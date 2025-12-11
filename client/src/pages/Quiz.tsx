import React, { useState } from "react";
import { figures } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, RefreshCw, Trophy } from "lucide-react";
import confetti from "canvas-confetti";

export default function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Simple quiz logic: Show an example, user guesses the figure name
  const currentFigure = figures[currentQuestionIndex];
  
  // Generate options: Correct answer + 3 random others
  const options = React.useMemo(() => {
    const others = figures
      .filter(f => f.id !== currentFigure.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    return [currentFigure, ...others].sort(() => 0.5 - Math.random());
  }, [currentFigure]);

  const handleAnswer = (answerId: string) => {
    if (selectedAnswer) return; // Prevent multiple guesses

    const correct = answerId === currentFigure.id;
    setSelectedAnswer(answerId);
    setIsCorrect(correct);

    if (correct) {
      setScore(s => s + 1);
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.7 },
        colors: ['#8a0000', '#d4af37', '#f4e4bc']
      });
    }

    setTimeout(() => {
      if (currentQuestionIndex < figures.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
        if (score > figures.length / 2) {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  if (showResult) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-6 text-center">
        <Trophy className="w-24 h-24 text-gold mb-4" />
        <h2 className="text-4xl font-serif font-bold text-primary">Quiz Complete!</h2>
        <p className="text-xl font-serif text-muted-foreground">
          You scored <span className="text-foreground font-bold">{score}</span> out of <span className="text-foreground font-bold">{figures.length}</span>
        </p>
        <div className="p-4 bg-paper border border-stone-300 rounded-lg max-w-md mx-auto italic text-stone-600">
          {score === figures.length ? "Truly a Master of Rhetoric!" : 
           score > figures.length / 2 ? "A Scholar in the making." : 
           "An Apprentice with much to learn."}
        </div>
        <Button onClick={restartQuiz} className="mt-8 bg-primary text-primary-foreground font-serif">
          <RefreshCw className="w-4 h-4 mr-2" /> Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-serif font-bold text-primary">Rhetorical Challenge</h2>
        <span className="font-mono text-sm text-muted-foreground bg-paper px-3 py-1 rounded-full border border-stone-200">
          Question {currentQuestionIndex + 1} / {figures.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-stone-300 bg-card/60 shadow-lg backdrop-blur-sm overflow-hidden">
            <div className="h-1 w-full bg-stone-200">
                <div 
                    className="h-full bg-primary transition-all duration-500 ease-out" 
                    style={{ width: `${((currentQuestionIndex) / figures.length) * 100}%` }}
                />
            </div>
            <CardHeader className="text-center py-10 pb-6">
              <CardTitle className="text-lg font-serif text-muted-foreground mb-4">
                Identify the figure of speech used in this example:
              </CardTitle>
              <blockquote className="text-2xl font-serif italic text-foreground leading-relaxed px-4">
                "{currentFigure.example}"
              </blockquote>
              <p className="text-sm text-muted-foreground mt-4">— {currentFigure.exampleSource}</p>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 pt-2">
              {options.map((option) => (
                <Button
                  key={option.id}
                  variant="outline"
                  className={`h-16 text-lg font-serif transition-all duration-300 justify-between px-6 ${
                    selectedAnswer === option.id
                      ? option.id === currentFigure.id
                        ? "bg-emerald-100 border-emerald-500 text-emerald-800 hover:bg-emerald-100 hover:text-emerald-800"
                        : "bg-red-100 border-red-500 text-red-800 hover:bg-red-100 hover:text-red-800"
                      : "hover:border-primary/50 hover:bg-primary/5"
                  }`}
                  onClick={() => handleAnswer(option.id)}
                  disabled={selectedAnswer !== null}
                >
                  {option.name}
                  {selectedAnswer === option.id && (
                    option.id === currentFigure.id ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <XCircle className="w-5 h-5 text-red-600" />
                  )}
                </Button>
              ))}
            </CardContent>
            {selectedAnswer && (
                <CardFooter className="bg-paper/50 border-t border-stone-200 p-4 justify-center">
                    <p className="text-sm text-stone-600 font-serif">
                        <span className="font-bold">{currentFigure.name}:</span> {currentFigure.definition}
                    </p>
                </CardFooter>
            )}
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
