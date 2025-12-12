import { useState, useEffect, useRef } from "react";
import { useRoute, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Swords, Check, X, Trophy, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import confetti from "canvas-confetti";

interface BattleQuestion {
  orderIndex: number;
  figureName: string;
  figureExample: string;
  options: string[];
  correctAnswer: string;
}

interface BattleUser {
  id: string;
  username: string | null;
  firstName: string | null;
}

interface Battle {
  id: string;
  challengerId: string;
  opponentId: string;
  status: string;
  difficulty: string;
  questionCount: number;
  challengerScore: number | null;
  opponentScore: number | null;
  challengerCompletedAt: string | null;
  opponentCompletedAt: string | null;
  winnerId: string | null;
  challenger: BattleUser | null;
  opponent: BattleUser | null;
}

export default function BattlePlay() {
  const [, params] = useRoute("/battle/:id");
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const battleId = params?.id;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [battleComplete, setBattleComplete] = useState(false);

  const { data: battle, isLoading: battleLoading } = useQuery<Battle>({
    queryKey: [`/api/battles/${battleId}`],
    enabled: !!battleId,
  });

  const { data: questions = [], isLoading: questionsLoading } = useQuery<BattleQuestion[]>({
    queryKey: [`/api/battles/${battleId}/questions`],
    enabled: !!battleId && battle?.status === "active",
  });

  const submitScoreMutation = useMutation({
    mutationFn: async (finalScore: number): Promise<Battle> => {
      const response = await apiRequest("POST", `/api/battles/${battleId}/submit`, { score: finalScore });
      return await response.json() as Battle;
    },
    onSuccess: (data: Battle) => {
      queryClient.invalidateQueries({ queryKey: ["/api/battles"] });
      queryClient.invalidateQueries({ queryKey: [`/api/battles/${battleId}`] });
      if (data.status === "completed") {
        if (data.winnerId === user?.id) {
          confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        }
      }
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to submit score", variant: "destructive" });
    },
  });

  const handleAnswer = (answer: string) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    const question = questions[currentQuestion];
    
    const correct = answer === question.correctAnswer;
    
    setIsCorrect(correct);
    if (correct) {
      scoreRef.current += 1;
      setScore(scoreRef.current);
    }
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(c => c + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setIsCorrect(false);
    } else {
      setBattleComplete(true);
      submitScoreMutation.mutate(scoreRef.current);
    }
  };

  useEffect(() => {
    if (battle) {
      const isChallenger = battle.challengerId === user?.id;
      const myCompleted = isChallenger ? battle.challengerCompletedAt : battle.opponentCompletedAt;
      if (myCompleted) {
        setBattleComplete(true);
      }
    }
  }, [battle, user?.id]);

  if (battleLoading || questionsLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!battle) {
    return (
      <div className="max-w-2xl mx-auto py-8 px-4 text-center">
        <Card className="p-8">
          <h2 className="text-2xl font-serif">Battle not found</h2>
          <Button onClick={() => navigate("/battle")} className="mt-4">
            Back to Arena
          </Button>
        </Card>
      </div>
    );
  }

  if (battle.status !== "active" && !battleComplete) {
    return (
      <div className="max-w-2xl mx-auto py-8 px-4 text-center">
        <Card className="p-8">
          <h2 className="text-2xl font-serif">Battle not active</h2>
          <p className="text-muted-foreground mt-2">This battle is not currently active.</p>
          <Button onClick={() => navigate("/battle")} className="mt-4">
            Back to Arena
          </Button>
        </Card>
      </div>
    );
  }

  const isChallenger = battle.challengerId === user?.id;
  const opponent = isChallenger ? battle.opponent : battle.challenger;

  if (battleComplete) {
    const myScore = isChallenger ? battle.challengerScore : battle.opponentScore;
    const theirScore = isChallenger ? battle.opponentScore : battle.challengerScore;
    const iWon = battle.winnerId === user?.id;
    const isDraw = battle.status === "completed" && !battle.winnerId;
    const waitingForOpponent = battle.status === "active";

    return (
      <div className="max-w-2xl mx-auto py-8 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="text-center p-8">
            {waitingForOpponent ? (
              <>
                <Loader2 className="w-16 h-16 mx-auto text-primary mb-4 animate-spin" />
                <h2 className="text-3xl font-serif font-bold mb-4">Score Submitted!</h2>
                <p className="text-xl mb-2">Your score: {score}</p>
                <p className="text-muted-foreground">Waiting for {opponent?.username || opponent?.firstName} to complete their turn...</p>
              </>
            ) : (
              <>
                <Trophy className={`w-16 h-16 mx-auto mb-4 ${iWon ? "text-amber-500" : isDraw ? "text-gray-500" : "text-red-500"}`} />
                <h2 className="text-3xl font-serif font-bold mb-4">
                  {iWon ? "Victory!" : isDraw ? "Draw!" : "Defeat"}
                </h2>
                <div className="text-xl mb-6">
                  <p>You: {myScore ?? score}</p>
                  <p>{opponent?.username || opponent?.firstName}: {theirScore}</p>
                </div>
              </>
            )}
            <Button onClick={() => navigate("/battle")} size="lg" data-testid="button-back-to-arena">
              Back to Arena
            </Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Swords className="w-5 h-5 text-primary" />
            <span className="font-serif">vs {opponent?.username || opponent?.firstName}</span>
          </div>
          <span className="text-sm text-muted-foreground">
            Question {currentQuestion + 1} of {questions.length}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-xl">
                What is <span className="text-primary">{question?.figureName}</span>?
              </CardTitle>
              {question?.figureExample && (
                <p className="italic text-muted-foreground mt-2">"{question.figureExample}"</p>
              )}
            </CardHeader>
            <CardContent className="space-y-3">
              {question?.options.map((option, index) => {
                const isSelected = selectedAnswer === option;
                let buttonClass = "w-full text-left justify-start h-auto py-4 px-4";
                
                if (showResult && isSelected) {
                  buttonClass += isCorrect ? " bg-green-100 border-green-500" : " bg-red-100 border-red-500";
                }

                return (
                  <Button
                    key={index}
                    variant="outline"
                    className={buttonClass}
                    onClick={() => handleAnswer(option)}
                    disabled={showResult}
                    data-testid={`option-${index}`}
                  >
                    <span className="line-clamp-3">{option}</span>
                    {showResult && isSelected && (
                      isCorrect ? <Check className="ml-auto w-5 h-5 text-green-600" /> : <X className="ml-auto w-5 h-5 text-red-600" />
                    )}
                  </Button>
                );
              })}

              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-4"
                >
                  <Button onClick={handleNext} className="w-full" size="lg" data-testid="button-next-question">
                    {currentQuestion < questions.length - 1 ? "Next Question" : "Finish Battle"}
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 text-center text-muted-foreground">
        Score: {score} / {currentQuestion + (showResult ? 1 : 0)}
      </div>
    </div>
  );
}
