import { useState, useEffect, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useLocation, Link } from "wouter";
import { figures, Figure } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { 
  Swords, 
  Crown, 
  Lock, 
  Copy, 
  Check, 
  Trophy, 
  Skull, 
  Clock, 
  Users,
  Scroll,
  BookOpen,
  RefreshCw,
  Share2,
  ArrowRight
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import confetti from "canvas-confetti";
import type { Challenge as ChallengeType, User } from "@shared/schema";
import { motion, AnimatePresence } from "framer-motion";

type Difficulty = "Apprentice" | "Scholar" | "Master" | "All";
type ChallengeMode = "list" | "create" | "join" | "play" | "results";

export default function Challenge() {
  const { isAuthenticated, isPremium } = useAuth();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  
  const [mode, setMode] = useState<ChallengeMode>("list");
  const [difficulty, setDifficulty] = useState<Difficulty>("All");
  const [questionCount, setQuestionCount] = useState(10);
  const [joinCode, setJoinCode] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);
  
  const [currentChallenge, setCurrentChallenge] = useState<ChallengeType | null>(null);
  const [challengeFigures, setChallengeFigures] = useState<Figure[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [quizComplete, setQuizComplete] = useState(false);

  const { data: user } = useQuery<User>({
    queryKey: ["/api/auth/user"],
  });

  const { data: challenges, isLoading: challengesLoading } = useQuery<ChallengeType[]>({
    queryKey: ["/api/challenges"],
    enabled: isAuthenticated && isPremium,
  });

  const createChallengeMutation = useMutation({
    mutationFn: async (data: { difficulty: string; questionCount: number }) => {
      const response = await fetch("/api/challenges", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create challenge");
      }
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/challenges"] });
      setCurrentChallenge(data.challenge);
      toast({
        title: "Challenge created!",
        description: "Share the code with a friend to challenge them.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const acceptChallengeMutation = useMutation({
    mutationFn: async (code: string) => {
      const response = await fetch(`/api/challenges/${code}/accept`, {
        method: "POST",
        credentials: "include",
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to accept challenge");
      }
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/challenges"] });
      setCurrentChallenge(data);
      startChallengeQuiz(data);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const submitScoreMutation = useMutation({
    mutationFn: async ({ code, score }: { code: string; score: number }) => {
      const response = await fetch(`/api/challenges/${code}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ score }),
        credentials: "include",
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to submit score");
      }
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/challenges"] });
      setCurrentChallenge(data);
      setMode("results");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const startChallengeQuiz = (challenge: ChallengeType) => {
    try {
      const figureIds = JSON.parse(challenge.figureIds);
      const challengeFigs = figureIds
        .map((id: string) => figures.find((f) => f.id === id))
        .filter(Boolean) as Figure[];
      
      if (challengeFigs.length === 0) {
        toast({
          title: "Error",
          description: "This challenge has no valid questions. Please try a different challenge.",
          variant: "destructive",
        });
        setMode("list");
        return;
      }
      
      setChallengeFigures(challengeFigs);
      setCurrentQuestionIndex(0);
      setScore(0);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setQuizComplete(false);
      setMode("play");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load challenge questions.",
        variant: "destructive",
      });
      setMode("list");
    }
  };

  const currentFigure = challengeFigures[currentQuestionIndex];

  const options = useMemo(() => {
    if (!currentFigure) return [];
    const others = figures
      .filter((f) => f.id !== currentFigure.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    return [currentFigure, ...others].sort(() => 0.5 - Math.random());
  }, [currentFigure]);

  const handleAnswer = (answerId: string) => {
    if (selectedAnswer) return;

    const correct = answerId === currentFigure.id;
    const newScore = correct ? score + 1 : score;
    
    setSelectedAnswer(answerId);
    setIsCorrect(correct);

    if (correct) {
      setScore(newScore);
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.7 },
        colors: ["#8a0000", "#d4af37", "#f4e4bc"],
      });
    }

    const isLastQuestion = currentQuestionIndex === challengeFigures.length - 1;
    
    if (isLastQuestion) {
      setQuizComplete(true);
      if (currentChallenge) {
        submitScoreMutation.mutate({ code: currentChallenge.code, score: newScore });
      }
    } else if (correct) {
      setTimeout(() => {
        advanceToNextQuestion();
      }, 1500);
    }
  };

  const advanceToNextQuestion = () => {
    setCurrentQuestionIndex((prev) => prev + 1);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  const goToNextQuestion = () => {
    if (currentQuestionIndex < challengeFigures.length - 1) {
      advanceToNextQuestion();
    } else {
      setQuizComplete(true);
      if (currentChallenge) {
        submitScoreMutation.mutate({ code: currentChallenge.code, score });
      }
    }
  };

  const handleCreateChallenge = () => {
    createChallengeMutation.mutate({ difficulty, questionCount });
  };

  const handleJoinChallenge = () => {
    if (joinCode.trim()) {
      acceptChallengeMutation.mutate(joinCode.trim());
    }
  };

  const copyCode = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
    toast({ title: "Code copied!", description: "Share it with a friend." });
  };

  const isCreator = currentChallenge?.creatorId === user?.id;
  const hasSubmittedScore = currentChallenge && (
    (isCreator && currentChallenge.creatorScore !== null) ||
    (!isCreator && currentChallenge.opponentScore !== null)
  );

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto mt-8 space-y-8 text-center">
        <div className="space-y-4">
          <Swords className="w-16 h-16 mx-auto text-primary" />
          <h1 className="text-4xl font-serif font-bold text-primary">Challenge a Friend</h1>
          <p className="text-xl text-muted-foreground font-serif">
            Challenge your friends to rhetorical duels and see who truly masters the art of eloquence.
          </p>
        </div>
        <Card className="p-6 space-y-4">
          <p className="text-muted-foreground font-serif">
            Sign in to create challenges, compete with friends, and track your victories.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/login">
              <Button size="lg" className="font-serif" data-testid="button-sign-in-challenge">
                <Scroll className="w-4 h-4 mr-2" />
                Sign In to Challenge
              </Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground font-serif">
            Already have a challenge code? Sign in first, then enter it here.
          </p>
        </Card>
      </div>
    );
  }

  if (!isPremium) {
    return (
      <div className="max-w-2xl mx-auto mt-8 space-y-8 text-center">
        <div className="space-y-4">
          <Lock className="w-16 h-16 mx-auto text-muted-foreground" />
          <h1 className="text-4xl font-serif font-bold text-primary">Challenge a Friend</h1>
          <p className="text-xl text-muted-foreground font-serif">
            Challenge your friends to rhetorical duels and see who truly masters the art of eloquence.
          </p>
        </div>
        <Card className="p-6">
          <p className="text-muted-foreground mb-4">
            This feature is available for premium members only.
          </p>
          <Link href="/upgrade">
            <Button size="lg" className="font-serif" data-testid="button-upgrade-for-challenges">
              <Crown className="w-4 h-4 mr-2" />
              Upgrade to Scholar's License
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  if (mode === "play" && currentFigure && !quizComplete) {
    return (
      <div className="max-w-3xl mx-auto mt-4 space-y-6">
        <div className="flex justify-between items-center bg-card/80 backdrop-blur p-4 rounded-lg border border-stone-200 shadow-sm">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-mono">YOUR SCORE</span>
            <span className="text-2xl font-serif font-bold text-primary">{score}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">
              Question {currentQuestionIndex + 1} of {challengeFigures.length}
            </span>
            <div className="w-32 h-2 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${(currentQuestionIndex / challengeFigures.length) * 100}%` }}
              />
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs text-muted-foreground font-mono">CHALLENGE</span>
            <p className="text-sm font-mono text-primary">{currentChallenge?.code}</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-stone-300 bg-card/60 shadow-lg backdrop-blur-sm overflow-hidden min-h-[400px] flex flex-col">
              <CardHeader className="text-center py-8 pb-4 flex-grow flex flex-col justify-center">
                <CardTitle className="text-lg font-serif text-muted-foreground mb-6">
                  Which figure is used here?
                </CardTitle>
                <blockquote className="text-2xl md:text-3xl font-serif italic text-foreground leading-relaxed px-4 md:px-12">
                  "{currentFigure?.example}"
                </blockquote>
                <p className="text-sm text-muted-foreground mt-6 font-medium">
                  — {currentFigure?.exampleSource}
                </p>
              </CardHeader>

              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-white/40">
                {options.map((option) => (
                  <Button
                    key={option.id}
                    variant="outline"
                    className={cn(
                      "h-20 text-lg font-serif transition-all duration-300 justify-between px-6 whitespace-normal leading-tight text-left",
                      selectedAnswer === option.id
                        ? option.id === currentFigure?.id
                          ? "bg-emerald-100 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500"
                          : "bg-red-100 border-red-500 text-red-900 ring-1 ring-red-500"
                        : "hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
                    )}
                    onClick={() => handleAnswer(option.id)}
                    disabled={selectedAnswer !== null}
                    data-testid={`button-answer-${option.id}`}
                  >
                    <span className="font-semibold">{option.name}</span>
                    {selectedAnswer === option.id &&
                      (option.id === currentFigure?.id ? (
                        <Check className="w-6 h-6 text-emerald-600 shrink-0" />
                      ) : (
                        <Skull className="w-6 h-6 text-red-600 shrink-0" />
                      ))}
                  </Button>
                ))}
              </CardContent>

              {selectedAnswer && (
                <CardFooter className="bg-paper/80 border-t border-stone-200 p-4 flex-col gap-4 animate-in slide-in-from-bottom-2">
                  <div className="text-center space-y-4 w-full">
                    <p className="text-stone-700 font-serif">
                      <span className="font-bold text-primary">{currentFigure?.name}:</span>{" "}
                      {currentFigure?.definition}
                    </p>
                    {isCorrect === false && (
                      <Button onClick={goToNextQuestion} className="font-serif" data-testid="button-next-question">
                        {currentQuestionIndex < challengeFigures.length - 1 ? "Next Question" : "Submit Score"}
                      </Button>
                    )}
                  </div>
                </CardFooter>
              )}
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  if (mode === "results" && currentChallenge) {
    const isComplete = currentChallenge.status === "completed";
    const myScore = isCreator ? currentChallenge.creatorScore : currentChallenge.opponentScore;
    const opponentScore = isCreator ? currentChallenge.opponentScore : currentChallenge.creatorScore;
    const isWinner = isComplete && myScore !== null && opponentScore !== null && myScore > opponentScore;
    const isTie = isComplete && myScore === opponentScore;

    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-6 text-center animate-in zoom-in-95 duration-500">
        {isComplete ? (
          isWinner ? (
            <Trophy className="w-24 h-24 text-gold mb-4 animate-bounce" />
          ) : isTie ? (
            <Users className="w-24 h-24 text-stone-400 mb-4" />
          ) : (
            <Skull className="w-24 h-24 text-stone-400 mb-4" />
          )
        ) : (
          <Clock className="w-24 h-24 text-amber-500 mb-4 animate-pulse" />
        )}

        <h2 className="text-4xl font-serif font-bold text-primary">
          {isComplete
            ? isWinner
              ? "Victory!"
              : isTie
              ? "A Draw!"
              : "Defeat!"
            : "Awaiting Opponent"}
        </h2>

        <div className="flex gap-8 text-xl font-serif">
          <div className="text-center">
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">You</p>
            <p className="text-4xl font-bold text-foreground">{myScore ?? "-"}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Opponent</p>
            <p className="text-4xl font-bold text-muted-foreground">{opponentScore ?? "..."}</p>
          </div>
        </div>

        {!isComplete && (
          <Card className="p-4 max-w-md space-y-4">
            <p className="text-muted-foreground font-serif">
              Share this code with your friend so they can take the challenge:
            </p>
            <div className="flex gap-2 justify-center">
              <code className="bg-muted px-4 py-2 rounded font-mono text-lg">{currentChallenge.code}</code>
              <Button variant="outline" size="icon" onClick={() => copyCode(currentChallenge.code)}>
                {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            <div className="flex gap-2 justify-center flex-wrap">
              <Button
                variant="outline"
                size="sm"
                className="font-serif text-xs"
                onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`I challenge you to a rhetorical duel! 🎭\n\nGo to https://www.witandword.co.uk/challenge and enter code: ${currentChallenge.code}`)}`, '_blank')}
              >
                WhatsApp
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-serif text-xs"
                onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`I challenge you to a rhetorical duel! 🎭\n\nGo to https://www.witandword.co.uk/challenge and enter code: ${currentChallenge.code}`)}`, '_blank')}
              >
                X / Twitter
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-serif text-xs"
                onClick={() => window.open(`mailto:?subject=${encodeURIComponent('Rhetorical Duel Challenge!')}&body=${encodeURIComponent(`I challenge you to a rhetorical duel!\n\nGo to https://www.witandword.co.uk/challenge and enter this code: ${currentChallenge.code}`)}`, '_blank')}
              >
                Email
              </Button>
            </div>
          </Card>
        )}

        <Button onClick={() => { setMode("list"); setCurrentChallenge(null); }} className="mt-8 font-serif">
          <RefreshCw className="w-4 h-4 mr-2" /> Back to Challenges
        </Button>
      </div>
    );
  }

  if (mode === "create") {
    return (
      <div className="max-w-2xl mx-auto mt-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-serif font-bold text-primary">Create a Challenge</h2>
          <p className="text-xl text-muted-foreground font-serif">Configure your rhetorical duel.</p>
        </div>

        {currentChallenge ? (
          <Card className="p-6 text-center space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-serif font-bold">Challenge Created!</h3>
              <p className="text-muted-foreground">Share this code with a friend:</p>
            </div>
            <div className="flex gap-2 justify-center">
              <code className="bg-muted px-6 py-3 rounded font-mono text-2xl">{currentChallenge.code}</code>
              <Button variant="outline" size="icon" onClick={() => copyCode(currentChallenge.code)} data-testid="button-copy-code">
                {copiedCode ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </Button>
            </div>
            
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground font-serif">Share via:</p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  className="font-serif"
                  onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`I challenge you to a rhetorical duel! 🎭\n\nGo to https://www.witandword.co.uk/challenge and enter code: ${currentChallenge.code}\n\nLet's see who knows their rhetoric better!`)}`, '_blank')}
                  data-testid="button-share-whatsapp"
                >
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="font-serif"
                  onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`I challenge you to a rhetorical duel! 🎭\n\nGo to https://www.witandword.co.uk/challenge and enter code: ${currentChallenge.code}`)}`, '_blank')}
                  data-testid="button-share-twitter"
                >
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  X / Twitter
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="font-serif"
                  onClick={() => window.open(`mailto:?subject=${encodeURIComponent('Rhetorical Duel Challenge!')}&body=${encodeURIComponent(`I challenge you to a rhetorical duel!\n\nGo to https://www.witandword.co.uk/challenge and enter this code: ${currentChallenge.code}\n\nLet's see who knows their rhetoric better!`)}`, '_blank')}
                  data-testid="button-share-email"
                >
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  Email
                </Button>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-left">
              <p className="text-sm font-serif text-amber-800">
                <strong>How it works:</strong> Your friend visits the Challenge page, clicks "Join Challenge", 
                enters your code, and takes the same quiz. Once you've both finished, you'll see who won!
              </p>
            </div>

            <div className="flex gap-4 justify-center">
              <Button onClick={() => startChallengeQuiz(currentChallenge)} className="font-serif" data-testid="button-take-challenge">
                Take Challenge Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" onClick={() => { setMode("list"); setCurrentChallenge(null); }} className="font-serif">
                Save for Later
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="p-6 space-y-8 bg-card/50 backdrop-blur-sm">
            <div className="space-y-4">
              <Label className="text-lg font-serif">Difficulty Level</Label>
              <div className="flex flex-wrap gap-2">
                {(["All", "Apprentice", "Scholar", "Master"] as Difficulty[]).map((level) => (
                  <Button
                    key={level}
                    variant={difficulty === level ? "default" : "outline"}
                    onClick={() => setDifficulty(level)}
                    className="font-serif min-w-[100px]"
                    data-testid={`button-difficulty-${level.toLowerCase()}`}
                  >
                    {level === "Master" && <Crown className="w-3 h-3 mr-2 text-amber-500" />}
                    {level === "Scholar" && <BookOpen className="w-3 h-3 mr-2 text-blue-500" />}
                    {level === "Apprentice" && <Scroll className="w-3 h-3 mr-2 text-stone-500" />}
                    {level}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between">
                <Label className="text-lg font-serif">Number of Questions</Label>
                <span className="font-mono text-primary font-bold">{questionCount}</span>
              </div>
              <Slider
                value={[questionCount]}
                onValueChange={(v) => setQuestionCount(v[0])}
                max={50}
                min={5}
                step={5}
                className="py-4"
                data-testid="slider-question-count"
              />
            </div>

            <div className="flex gap-4">
              <Button
                size="lg"
                className="flex-1 text-lg font-serif h-12"
                onClick={handleCreateChallenge}
                disabled={createChallengeMutation.isPending}
                data-testid="button-create-challenge"
              >
                {createChallengeMutation.isPending ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                ) : (
                  <>
                    <Swords className="w-5 h-5 mr-2" />
                    Create Challenge
                  </>
                )}
              </Button>
              <Button variant="outline" onClick={() => setMode("list")} className="font-serif" data-testid="button-cancel-create">
                Cancel
              </Button>
            </div>
          </Card>
        )}
      </div>
    );
  }

  if (mode === "join") {
    return (
      <div className="max-w-md mx-auto mt-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-serif font-bold text-primary">Join a Challenge</h2>
          <p className="text-xl text-muted-foreground font-serif">Enter the code your friend shared.</p>
        </div>

        <Card className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="join-code" className="font-serif">Challenge Code</Label>
            <Input
              id="join-code"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              placeholder="Enter code"
              className="text-center text-xl font-mono"
              maxLength={12}
              data-testid="input-join-code"
            />
          </div>

          <div className="flex gap-4">
            <Button
              size="lg"
              className="flex-1 font-serif"
              onClick={handleJoinChallenge}
              disabled={acceptChallengeMutation.isPending || !joinCode.trim()}
              data-testid="button-join-challenge"
            >
              {acceptChallengeMutation.isPending ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
              ) : (
                <>
                  <Swords className="w-5 h-5 mr-2" />
                  Accept Challenge
                </>
              )}
            </Button>
            <Button variant="outline" onClick={() => setMode("list")} className="font-serif" data-testid="button-cancel-join">
              Cancel
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const pendingChallenges = challenges?.filter(
    (c) => c.status === "pending" || c.status === "accepted"
  ) || [];
  const completedChallenges = challenges?.filter((c) => c.status === "completed") || [];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="border-b border-stone-300 pb-6">
        <h1 className="text-4xl font-serif font-bold text-primary mb-2">Challenge a Friend</h1>
        <p className="text-muted-foreground font-serif">
          Create rhetorical duels and compete with friends
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card
          className="cursor-pointer transition-all hover:border-primary/50 hover:shadow-md"
          onClick={() => setMode("create")}
          data-testid="card-create-challenge"
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-serif">
              <Swords className="w-5 h-5" /> Create Challenge
            </CardTitle>
            <CardDescription>Start a new duel and share the code</CardDescription>
          </CardHeader>
        </Card>
        <Card
          className="cursor-pointer transition-all hover:border-primary/50 hover:shadow-md"
          onClick={() => setMode("join")}
          data-testid="card-join-challenge"
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-serif">
              <Users className="w-5 h-5" /> Join Challenge
            </CardTitle>
            <CardDescription>Enter a code to accept a friend's challenge</CardDescription>
          </CardHeader>
        </Card>
      </div>

      {challengesLoading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      ) : (
        <>
          {pendingChallenges.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-serif font-bold text-foreground">Active Challenges</h2>
              <div className="grid gap-4">
                {pendingChallenges.map((challenge) => {
                  const isCreatorOfChallenge = challenge.creatorId === user?.id;
                  const hasMyScore = isCreatorOfChallenge
                    ? challenge.creatorScore !== null
                    : challenge.opponentScore !== null;

                  return (
                    <Card key={challenge.id} className="p-4" data-testid={`card-challenge-${challenge.code}`}>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <code className="bg-muted px-2 py-1 rounded font-mono">{challenge.code}</code>
                            <span className="text-sm text-muted-foreground">
                              {challenge.difficulty} • {challenge.questionCount} questions
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {isCreatorOfChallenge ? "You created this challenge" : "You were challenged"}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          {!hasMyScore ? (
                            <Button
                              onClick={() => {
                                setCurrentChallenge(challenge);
                                startChallengeQuiz(challenge);
                              }}
                              className="font-serif"
                              data-testid={`button-play-${challenge.code}`}
                            >
                              <Swords className="w-4 h-4 mr-2" />
                              Play Now
                            </Button>
                          ) : (
                            <Button
                              variant="outline"
                              onClick={() => {
                                setCurrentChallenge(challenge);
                                setMode("results");
                              }}
                              className="font-serif"
                              data-testid={`button-view-${challenge.code}`}
                            >
                              View Status
                            </Button>
                          )}
                          <Button variant="ghost" size="icon" onClick={() => copyCode(challenge.code)}>
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {completedChallenges.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-serif font-bold text-foreground">Completed Challenges</h2>
              <div className="grid gap-4">
                {completedChallenges.map((challenge) => {
                  const isCreatorOfChallenge = challenge.creatorId === user?.id;
                  const myScore = isCreatorOfChallenge ? challenge.creatorScore : challenge.opponentScore;
                  const opponentScore = isCreatorOfChallenge ? challenge.opponentScore : challenge.creatorScore;
                  const won = myScore !== null && opponentScore !== null && myScore > opponentScore;

                  return (
                    <Card key={challenge.id} className="p-4" data-testid={`card-completed-${challenge.code}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          {won ? (
                            <Trophy className="w-6 h-6 text-amber-500" />
                          ) : myScore === opponentScore ? (
                            <Users className="w-6 h-6 text-stone-400" />
                          ) : (
                            <Skull className="w-6 h-6 text-stone-400" />
                          )}
                          <div className="space-y-1">
                            <p className="font-serif font-medium">
                              {won ? "Victory!" : myScore === opponentScore ? "Draw" : "Defeat"}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {myScore} - {opponentScore} • {challenge.difficulty}
                            </p>
                          </div>
                        </div>
                        <code className="bg-muted px-2 py-1 rounded font-mono text-sm">{challenge.code}</code>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {pendingChallenges.length === 0 && completedChallenges.length === 0 && (
            <Card className="p-8 text-center">
              <Swords className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-serif font-bold mb-2">No challenges yet</h3>
              <p className="text-muted-foreground mb-4">
                Create a challenge and share the code with a friend to start a duel!
              </p>
              <Button onClick={() => setMode("create")} className="font-serif" data-testid="button-create-first-challenge">
                <Swords className="w-4 h-4 mr-2" />
                Create Your First Challenge
              </Button>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
