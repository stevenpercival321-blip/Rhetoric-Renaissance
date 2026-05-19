import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { figures, Figure } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, RefreshCw, Trophy, Swords, User, Bot, Skull, Crown, Scroll, BookOpen, Users, LogIn, Info, GraduationCap, Minimize2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import confetti from "canvas-confetti";
import { playCelebrationSound, unlockAudio } from "@/lib/sounds";
import { cn } from "@/lib/utils";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";
import { Lock } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { Facebook, MessageCircle, Link as LinkIcon, Check } from "lucide-react";
import { saveGuestQuizResult, getGuestStats, incrementGuestQuizAttempts } from "@/lib/guestStorage";
import { useSpacedRepetition } from "@/hooks/useSpacedRepetition";
import ReportFigure from "@/components/ReportFigure";
import ExpertTip from "@/components/ExpertTip";

type GameMode = "solo" | "battle";
type Difficulty = "Apprentice" | "Scholar" | "Master" | "All";
type ExamLevelFilter = "All" | "GCSE" | "A-Level";

const FREE_MAX_QUESTIONS = 10;
const FREE_DAILY_QUESTION_LIMIT = 20;
const FREE_DIFFICULTIES: Difficulty[] = ["Apprentice"];
const GUEST_QUIZ_STORAGE_KEY = "witandword_guest_quiz_usage";
const GUEST_TOTAL_QUIZ_LIMIT = 2;

function getGuestDailyUsage(): { date: string; count: number } {
  try {
    const stored = localStorage.getItem(GUEST_QUIZ_STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      const today = new Date().toISOString().split('T')[0];
      if (data.date === today) {
        return data;
      }
    }
  } catch (e) {}
  return { date: new Date().toISOString().split('T')[0], count: 0 };
}

function incrementGuestDailyUsage(questionCount: number): void {
  const usage = getGuestDailyUsage();
  usage.count += questionCount;
  localStorage.setItem(GUEST_QUIZ_STORAGE_KEY, JSON.stringify(usage));
}

export default function Quiz() {
  const { isAuthenticated, isPremium, isGuest, user } = useAuth();
  
  // Only use spaced repetition for authenticated users
  const spacedRep = useSpacedRepetition();
  const dueCards = isAuthenticated ? spacedRep.dueCards : [];
  const recordReview = spacedRep.recordReview;
  
  // Setup State
  const [gameStarted, setGameStarted] = useState(false);
  const [gameMode, setGameMode] = useState<GameMode>("solo");
  const [difficulty, setDifficulty] = useState<Difficulty>("All");
  const [examLevelFilter, setExamLevelFilter] = useState<ExamLevelFilter>("All");
  const [questionCount, setQuestionCount] = useState(10);
  const [isMatchmaking, setIsMatchmaking] = useState(false);

  // Quiz State
  const [quizQuestions, setQuizQuestions] = useState<Figure[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [opponentScore, setOpponentScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Battle Mockup State
  const [opponentName, setOpponentName] = useState("Unknown Scholar");
  const [opponentAnswered, setOpponentAnswered] = useState(false);
  
  // Settings
  const [showExplanations, setShowExplanations] = useState(true);
  
  // Focus mode
  const [isFullscreen, setIsFullscreen] = useState(false);
  const lastTapTime = useRef<number>(0);

  const handleQuizTap = useCallback(() => {
    const now = Date.now();
    const timeSinceLastTap = now - lastTapTime.current;
    
    if (timeSinceLastTap < 300 && timeSinceLastTap > 0) {
      setIsFullscreen(true);
      trackEvent('quiz_focus_mode', 'Quiz', 'double_tap');
    }
    
    lastTapTime.current = now;
  }, []);
  
  // Daily quiz limit tracking for free users
  const [dailyQuizCount, setDailyQuizCount] = useState(0);
  const [dailyLimitLoading, setDailyLimitLoading] = useState(true);
  
  // Set default difficulty for non-premium users
  useEffect(() => {
    if (!isPremium && difficulty === "All") {
      setDifficulty("Apprentice");
    }
  }, [isPremium, difficulty]);
  
  // Track randomly selected examples for each question
  const [selectedExamples, setSelectedExamples] = useState<{text: string, source: string}[]>([]);
  
  // Fetch daily quiz usage on mount
  useEffect(() => {
    const fetchDailyUsage = async () => {
      try {
        if (isPremium) {
          return;
        }
        
        // For guests or anonymous visitors, use localStorage
        if (isGuest || !isAuthenticated) {
          const usage = getGuestDailyUsage();
          setDailyQuizCount(usage.count);
          return;
        }
        
        // For authenticated free users, fetch from API
        if (isAuthenticated) {
          const response = await fetch('/api/quiz-usage/today', { credentials: 'include' });
          if (response.ok) {
            const data = await response.json();
            setDailyQuizCount(data.count);
          }
        }
      } catch (e) {
        console.error("Error fetching quiz usage:", e);
      } finally {
        setDailyLimitLoading(false);
      }
    };
    
    fetchDailyUsage();
  }, [isPremium, isGuest, isAuthenticated]);
  
  // Check if daily limit reached (based on questions, not quizzes)
  // Treat <5 remaining as "limit reached" since minimum quiz is 5 questions
  const remainingQuestions = Math.max(0, FREE_DAILY_QUESTION_LIMIT - dailyQuizCount);
  const dailyLimitReached = !isPremium && remainingQuestions < 5;
  
  // Clamp questionCount to remaining questions when limit changes
  useEffect(() => {
    if (!isPremium && remainingQuestions > 0 && questionCount > remainingQuestions) {
      // Clamp to remaining questions (allow any size when running low)
      setQuestionCount(remainingQuestions);
    }
  }, [remainingQuestions, isPremium, questionCount]);
  
  // Get figures that are due for review (only for authenticated users)
  const dueFigureIds = useMemo(() => {
    if (!isAuthenticated) return new Set<string>();
    return new Set(dueCards.map(card => card.figureId));
  }, [dueCards, isAuthenticated]);

  // Save quiz results mutation
  const saveQuizResult = useMutation({
    mutationFn: async (data: {
      gameMode: string;
      difficulty: string;
      questionCount: number;
      score: number;
      opponentScore?: number | null;
      opponentName?: string | null;
    }) => {
      const response = await fetch('/api/quiz-results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Failed to save quiz result');
      return response.json();
    },
    onSuccess: (_data, variables) => {
      // Update daily question count after successful save
      if (!isPremium) {
        setDailyQuizCount(prev => prev + variables.questionCount);
      }
    },
  });

  // Initialize Quiz
  const startQuiz = () => {
    // Check daily limit for free users
    if (!isPremium && dailyLimitReached) {
      trackEvent('quiz_limit_blocked', 'Quiz', 'daily_limit');
      return;
    }
    
    // Track guest quiz attempts for total limit enforcement (question count tracked on completion)
    if (!isPremium && (isGuest || !isAuthenticated)) {
      incrementGuestQuizAttempts();
    }
    
    unlockAudio(); // Unlock audio on iOS before quiz starts
    trackEvent('quiz_start', 'Quiz', `${gameMode}-${difficulty}`, questionCount);
    if (gameMode === "battle") {
      setIsMatchmaking(true);
      setTimeout(() => {
        setIsMatchmaking(false);
        const opponents = ["Sir Francis Bacon", "Erasmus", "Thomas More", "John Donne", "Ben Jonson"];
        setOpponentName(opponents[Math.floor(Math.random() * opponents.length)]);
        initializeQuestions();
        setGameStarted(true);
      }, 2000);
    } else {
      initializeQuestions();
      setGameStarted(true);
    }
  };

  const initializeQuestions = () => {
    let pool = figures;
    
    // Free users can only access Apprentice figures
    if (!isPremium) {
      pool = figures.filter(f => f.difficulty === "Apprentice");
    } else if (difficulty !== "All") {
      pool = figures.filter(f => f.difficulty === difficulty);
    }
    
    // Filter by exam level
    if (examLevelFilter !== "All") {
      if (examLevelFilter === "GCSE") {
        pool = pool.filter(f => f.examLevel === "GCSE Core" || f.examLevel === "GCSE Higher");
      } else if (examLevelFilter === "A-Level") {
        pool = pool.filter(f => f.examLevel === "GCSE Core" || f.examLevel === "GCSE Higher" || f.examLevel === "A-Level");
      }
    }
    
    // Free users limited to FREE_MAX_QUESTIONS
    const maxQuestions = isPremium ? questionCount : Math.min(questionCount, FREE_MAX_QUESTIONS);
    
    // Weighted random selection: prioritize due figures
    // Due figures get 3x weight, others get 1x weight
    const weightedPool = pool.map(figure => ({
      figure,
      weight: dueFigureIds.has(figure.id) ? 3 : 1
    }));
    
    const selectedFigures: Figure[] = [];
    const remainingPool = [...weightedPool];
    
    while (selectedFigures.length < Math.min(maxQuestions, pool.length) && remainingPool.length > 0) {
      // Calculate total weight
      const totalWeight = remainingPool.reduce((sum, item) => sum + item.weight, 0);
      
      // Pick a random value within the total weight
      let random = Math.random() * totalWeight;
      
      // Find the figure that corresponds to this weight
      let selectedIndex = 0;
      for (let i = 0; i < remainingPool.length; i++) {
        random -= remainingPool[i].weight;
        if (random <= 0) {
          selectedIndex = i;
          break;
        }
      }
      
      // Add the selected figure and remove from pool
      selectedFigures.push(remainingPool[selectedIndex].figure);
      remainingPool.splice(selectedIndex, 1);
    }
    
    // Shuffle the selected questions so due figures aren't all at the start
    const shuffledQuestions = selectedFigures.sort(() => 0.5 - Math.random());
    
    // For each question, randomly select an example from main example + additionalExamples
    const examples = shuffledQuestions.map(figure => {
      const allExamples = [
        { text: figure.example, source: figure.exampleSource },
        ...(figure.additionalExamples || [])
      ];
      return allExamples[Math.floor(Math.random() * allExamples.length)];
    });
    
    setQuizQuestions(shuffledQuestions);
    setSelectedExamples(examples);
    setCurrentQuestionIndex(0);
    setScore(0);
    setOpponentScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setOpponentAnswered(false);
  };

  const currentFigure = quizQuestions[currentQuestionIndex];
  
  // Generate options - filter by exam level so wrong answers are also from the syllabus
  const options = React.useMemo(() => {
    if (!currentFigure) return [];
    
    // Get the pool of figures for wrong answers based on exam level
    let optionsPool = figures;
    if (examLevelFilter === "GCSE") {
      optionsPool = figures.filter(f => f.examLevel === "GCSE Core" || f.examLevel === "GCSE Higher");
    } else if (examLevelFilter === "A-Level") {
      optionsPool = figures.filter(f => f.examLevel === "GCSE Core" || f.examLevel === "GCSE Higher" || f.examLevel === "A-Level");
    }
    
    const others = optionsPool
      .filter(f => f.id !== currentFigure.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    return [currentFigure, ...others].sort(() => 0.5 - Math.random());
  }, [currentFigure, examLevelFilter]);

  // Opponent AI Logic (Mockup)
  useEffect(() => {
    if (gameMode === "battle" && gameStarted && !showResult && !opponentAnswered) {
      const delay = Math.random() * 2000 + 1000; // 1-3s delay
      const timer = setTimeout(() => {
        // AI difficulty based on selected difficulty
        const chance = difficulty === "Master" ? 0.8 : difficulty === "Scholar" ? 0.6 : 0.4;
        const aiCorrect = Math.random() < chance;
        
        if (aiCorrect) {
            setOpponentScore(s => s + 1);
        }
        setOpponentAnswered(true);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [currentQuestionIndex, gameStarted, showResult, opponentAnswered, gameMode, difficulty]);

  const handleAnswer = (answerId: string) => {
    if (selectedAnswer) return; 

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
    
    // Record in spaced repetition system (for logged-in users)
    // Quality: 4 = correct (good recall), 1 = incorrect (failed recall)
    if (user) {
      recordReview({ figureId: currentFigure.id, quality: correct ? 4 : 1 });
    }
    // Wait for user to click "Next Question" button
  };

  const goToNextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setOpponentAnswered(false);
    } else {
      setShowResult(true);
      // Perfect score celebration with cheering sound
      // Note: score is already updated from handleAnswer by the time user clicks the button
      if (score === quizQuestions.length) {
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.6 },
          colors: ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4']
        });
        playCelebrationSound();
      } else if (score > quizQuestions.length / 2 && score >= opponentScore) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  };

  // Save quiz result when quiz finishes
  useEffect(() => {
    if (showResult && quizQuestions.length > 0) {
      trackEvent('quiz_complete', 'Quiz', `${gameMode}-${difficulty}`, score);
      if (isAuthenticated) {
        saveQuizResult.mutate({
          gameMode,
          difficulty,
          questionCount: quizQuestions.length,
          score,
          opponentScore: gameMode === "battle" ? opponentScore : null,
          opponentName: gameMode === "battle" ? opponentName : null,
        });
        // Daily question count is updated in the mutation's onSuccess callback
      } else {
        saveGuestQuizResult({
          gameMode,
          difficulty,
          questionCount: quizQuestions.length,
          score,
        });
        // Update daily question count for guests
        incrementGuestDailyUsage(quizQuestions.length);
        setDailyQuizCount(prev => prev + quizQuestions.length);
      }
    }
  }, [showResult]);

  const resetGame = () => {
    setGameStarted(false);
    setGameMode("solo");
  };

  if (!gameStarted) {
    // Check if guest has exceeded total quiz limit (based on attempts, not completions)
    const guestStats = isGuest ? getGuestStats() : null;
    const guestLimitReached = isGuest && guestStats && guestStats.quizAttempts >= GUEST_TOTAL_QUIZ_LIMIT;

    if (guestLimitReached) {
      return (
        <div className="max-w-2xl mx-auto mt-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mb-6">
              <Lock className="w-10 h-10 text-amber-600" />
            </div>
            <h2 className="text-4xl font-serif font-bold text-primary">Enjoying the Garden?</h2>
            <p className="text-xl text-muted-foreground font-serif">
              You've completed {GUEST_TOTAL_QUIZ_LIMIT} quizzes as a guest.
            </p>
          </div>

          <Card className="p-8 text-center space-y-6 bg-gradient-to-b from-amber-50/50 to-white border-amber-200">
            <div className="space-y-3">
              <h3 className="text-2xl font-serif font-semibold text-stone-800">Create a Free Account</h3>
              <p className="text-muted-foreground font-serif">
                Sign in to continue your journey through the Garden of Eloquence. 
                Your progress will sync across devices and you'll unlock the leaderboard.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="/login">
                <Button size="lg" className="font-serif w-full sm:w-auto" data-testid="button-guest-limit-signin">
                  <LogIn className="w-5 h-5 mr-2" />
                  Sign In to Continue
                </Button>
              </a>
            </div>

            <div className="pt-4 border-t border-stone-200">
              <p className="text-sm text-muted-foreground font-serif">
                Already loving Wit and Word? <Link href="/upgrade" className="text-amber-600 hover:underline">Upgrade to Scholar's License</Link> for full access.
              </p>
            </div>
          </Card>
        </div>
      );
    }

    if (isMatchmaking) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-6 text-center animate-in fade-in duration-500">
                <div className="relative">
                    <div className="absolute inset-0 animate-ping rounded-full bg-primary/20"></div>
                    <Swords className="w-16 h-16 text-primary animate-pulse" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-foreground">Seeking a Worthy Adversary...</h2>
                <p className="text-muted-foreground font-serif italic">Scouring the universities of Oxford and Cambridge...</p>
            </div>
        )
    }

    return (
      <div className="max-w-2xl mx-auto mt-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-serif font-bold text-primary">Prepare Thy Wit</h2>
          <p className="text-xl text-muted-foreground font-serif">Configure your rhetorical challenge.</p>
        </div>

        <ExpertTip />

        {isGuest && guestStats && (
          <div className="bg-gradient-to-r from-primary/5 via-amber-50/50 to-primary/5 border border-primary/20 rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-sm font-serif text-stone-600">
              <span className="font-medium text-amber-700">{GUEST_TOTAL_QUIZ_LIMIT - guestStats.quizAttempts} free quizzes remaining.</span>
              {' '}Sign in to continue learning without limits.
            </div>
            <a href="/login">
              <Button size="sm" className="font-serif" data-testid="button-quiz-signin">
                <LogIn className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            </a>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card 
                className={cn("cursor-pointer transition-all hover:border-primary/50", gameMode === "solo" ? "border-primary bg-primary/5 ring-1 ring-primary" : "")}
                onClick={() => setGameMode("solo")}
            >
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-serif"><User className="w-5 h-5" /> Solo Practice</CardTitle>
                    <CardDescription>Hone your skills in private study.</CardDescription>
                </CardHeader>
            </Card>
            <Card 
                className={cn(
                  "transition-all relative",
                  isPremium 
                    ? "cursor-pointer hover:border-primary/50" 
                    : "opacity-75 cursor-not-allowed",
                  gameMode === "battle" ? "border-primary bg-primary/5 ring-1 ring-primary" : ""
                )}
                onClick={() => isPremium && setGameMode("battle")}
            >
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-serif">
                      <Swords className="w-5 h-5" /> Head to Head
                      {!isPremium && <Lock className="w-4 h-4 text-amber-600" />}
                    </CardTitle>
                    <CardDescription>
                      {isPremium 
                        ? "Challenge a rival scholar to a duel."
                        : <span className="text-amber-600">Upgrade to unlock battle mode</span>
                      }
                    </CardDescription>
                </CardHeader>
            </Card>
        </div>

        <Card className="p-6 space-y-8 bg-card/50 backdrop-blur-sm">
            <div className="space-y-4">
                <Label className="text-lg font-serif">Difficulty Level</Label>
                <div className="flex flex-wrap gap-2">
                    {(["All", "Apprentice", "Scholar", "Master"] as Difficulty[]).map((level) => {
                        const isLocked = !isPremium && level !== "Apprentice";
                        return (
                            <Button
                                key={level}
                                variant={difficulty === level ? "default" : "outline"}
                                onClick={() => !isLocked && setDifficulty(level)}
                                className={cn("font-serif min-w-[100px]", isLocked && "opacity-60 cursor-not-allowed")}
                                disabled={isLocked}
                            >
                                {level === "Master" && <Crown className="w-3 h-3 mr-2 text-amber-500" />}
                                {level === "Scholar" && <BookOpen className="w-3 h-3 mr-2 text-blue-500" />}
                                {level === "Apprentice" && <Scroll className="w-3 h-3 mr-2 text-stone-500" />}
                                {isLocked && <Lock className="w-3 h-3 mr-2" />}
                                {level}
                            </Button>
                        );
                    })}
                </div>
                {!isPremium && (
                  <div className="text-sm font-serif space-y-1 pt-1">
                    <p className="text-stone-600">
                      <span className="font-semibold text-blue-700">Scholar:</span> intermediate figures with harder recognition questions.{" "}
                      <span className="font-semibold text-amber-700">Master:</span> advanced figures most students never encounter.
                    </p>
                    <p>
                      <Link href="/upgrade" className="text-amber-600 underline hover:no-underline font-semibold">Upgrade from £3.99/month</Link> to unlock both levels.
                    </p>
                  </div>
                )}
            </div>

            <div className="space-y-4">
                <Label className="text-lg font-serif flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  Exam Focus
                </Label>
                <div className="flex flex-wrap gap-2">
                    {(["All", "GCSE", "A-Level"] as ExamLevelFilter[]).map((level) => (
                        <Button
                            key={level}
                            variant={examLevelFilter === level ? "default" : "outline"}
                            onClick={() => setExamLevelFilter(level)}
                            className={cn("font-serif min-w-[100px]")}
                            data-testid={`button-exam-${level.toLowerCase()}`}
                        >
                            {level === "GCSE" && <span className="w-2 h-2 rounded-full bg-green-500 mr-2" />}
                            {level === "A-Level" && <span className="w-2 h-2 rounded-full bg-purple-500 mr-2" />}
                            {level === "All" ? "All Figures" : level}
                        </Button>
                    ))}
                </div>
                <p className="text-sm text-muted-foreground font-serif">
                  {examLevelFilter === "GCSE" && "Focus on figures relevant to GCSE English Language (AQA, Edexcel, OCR)"}
                  {examLevelFilter === "A-Level" && "Includes GCSE plus advanced A-Level rhetorical devices"}
                  {examLevelFilter === "All" && "Practice with all 210 rhetorical figures"}
                </p>
            </div>

            <div className="space-y-4">
                <div className="flex justify-between">
                    <Label className="text-lg font-serif">Number of Questions</Label>
                    <span className="font-mono text-primary font-bold">
                      {isPremium ? questionCount : Math.min(questionCount, FREE_MAX_QUESTIONS, remainingQuestions || FREE_MAX_QUESTIONS)}
                    </span>
                </div>
                <Slider 
                    value={[questionCount]} 
                    onValueChange={(v) => setQuestionCount(v[0])} 
                    max={isPremium ? 50 : Math.min(FREE_MAX_QUESTIONS, remainingQuestions)} 
                    min={5} 
                    step={5}
                    className="py-4"
                    disabled={dailyLimitReached}
                />
                {!isPremium && remainingQuestions < FREE_MAX_QUESTIONS && remainingQuestions >= 5 && (
                  <p className="text-sm text-amber-600 font-serif">
                    You have {remainingQuestions} questions remaining today. <Link href="/upgrade" className="underline hover:no-underline">Upgrade</Link> for unlimited.
                  </p>
                )}
                {!isPremium && remainingQuestions >= FREE_MAX_QUESTIONS && (
                  <p className="text-sm text-amber-600 font-serif">
                    Free tier limited to {FREE_MAX_QUESTIONS} questions per quiz. <Link href="/upgrade" className="underline hover:no-underline">Upgrade</Link> for unlimited.
                  </p>
                )}
            </div>

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-muted-foreground" />
                    <Label htmlFor="show-explanations" className="text-base font-serif cursor-pointer">
                        Show explanations after each answer
                    </Label>
                </div>
                <Switch
                    id="show-explanations"
                    checked={showExplanations}
                    onCheckedChange={setShowExplanations}
                    data-testid="switch-show-explanations"
                />
            </div>

            {!isPremium && !dailyLimitLoading && isAuthenticated && !isGuest && (
              <div className={cn(
                "p-4 rounded-lg border text-center",
                dailyLimitReached 
                  ? "bg-amber-100 border-amber-300" 
                  : "bg-amber-50 border-amber-200"
              )}>
                {dailyLimitReached ? (
                  <>
                    <p className="font-serif text-amber-800 font-medium mb-2">
                      You're on a roll! 🎯
                    </p>
                    <p className="text-sm text-amber-700 font-serif mb-3">
                      You've completed all {FREE_DAILY_QUESTION_LIMIT} free questions for today. Great work on practising your rhetoric! 
                      Come back tomorrow to continue your learning journey, or upgrade for unlimited access.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Link href="/flashcards">
                        <Button variant="outline" className="font-serif border-amber-600 text-amber-800 hover:bg-amber-100" data-testid="button-try-flashcards">
                          <BookOpen className="w-4 h-4 mr-2" />
                          Practice Flashcards Instead
                        </Button>
                      </Link>
                      <Link href="/upgrade">
                        <Button className="font-serif bg-primary hover:bg-primary/90" data-testid="button-upgrade-limit">
                          <Crown className="w-4 h-4 mr-2" />
                          Upgrade for Unlimited
                        </Button>
                      </Link>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-amber-800 font-serif">
                    <span className="font-medium">{remainingQuestions} of {FREE_DAILY_QUESTION_LIMIT}</span> free questions remaining today. 
                    <Link href="/upgrade" className="underline hover:no-underline ml-1">Upgrade</Link> for unlimited.
                  </p>
                )}
              </div>
            )}

            <Button 
              size="lg" 
              className="w-full text-lg font-serif h-12" 
              onClick={startQuiz}
              disabled={dailyLimitReached || dailyLimitLoading}
              data-testid="button-start-quiz"
            >
                {dailyLimitReached ? "Daily Limit Reached" : "Commence Challenge"}
            </Button>
        </Card>
      </div>
    );
  }

  if (showResult) {
    const isWin = gameMode === "battle" ? score > opponentScore : score > quizQuestions.length / 2;
    
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-6 text-center animate-in zoom-in-95 duration-500">
        {isWin ? <Trophy className="w-24 h-24 text-gold mb-4 animate-bounce" /> : <Skull className="w-24 h-24 text-stone-400 mb-4" />}
        
        <h2 className="text-4xl font-serif font-bold text-primary">
            {gameMode === "battle" 
                ? (score > opponentScore ? "Victory!" : score < opponentScore ? "Defeat!" : "A Draw!") 
                : "Quiz Complete!"}
        </h2>
        
        <div className="flex gap-8 text-xl font-serif">
            <div className="text-center">
                <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">You</p>
                <p className="text-4xl font-bold text-foreground">{score}</p>
            </div>
            {gameMode === "battle" && (
                <div className="text-center">
                    <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">{opponentName}</p>
                    <p className="text-4xl font-bold text-muted-foreground">{opponentScore}</p>
                </div>
            )}
        </div>

        <div className="p-4 bg-paper border border-stone-300 rounded-lg max-w-md mx-auto italic text-stone-600">
           {score === quizQuestions.length ? "Truly a Master of Rhetoric! Peacham himself would applaud." : 
           score >= quizQuestions.length * 0.7 ? "A Scholar in the making — thy eloquence grows stronger!" : 
           score >= quizQuestions.length * 0.5 ? "Well begun! The path to mastery awaits." :
           score > 0 ? "Every great orator started here. Practice makes perfect!" :
           "The first step on a noble journey. Try again, brave scholar!"}
        </div>

        <div className="mt-6 space-y-2">
          <p className="text-xs text-muted-foreground font-serif text-center">Share your result</p>
          <div className="flex gap-2 justify-center flex-wrap">
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://www.witandword.co.uk/quiz/result?score=${score}&total=${quizQuestions.length}&difficulty=${encodeURIComponent(difficulty)}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-stone-300 text-sm font-serif text-stone-700 hover:bg-stone-100 transition-colors"
              data-testid="button-share-facebook"
            >
              <Facebook className="w-4 h-4 text-blue-600" /> Facebook
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`I scored ${score}/${quizQuestions.length} on the ${difficulty} quiz in the Garden of Eloquence! Can you beat it? https://www.witandword.co.uk/quiz/result?score=${score}&total=${quizQuestions.length}&difficulty=${encodeURIComponent(difficulty)}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-stone-300 text-sm font-serif text-stone-700 hover:bg-stone-100 transition-colors"
              data-testid="button-share-whatsapp"
            >
              <MessageCircle className="w-4 h-4 text-green-600" /> WhatsApp
            </a>
            <button
              onClick={async () => {
                const url = `https://www.witandword.co.uk/quiz/result?score=${score}&total=${quizQuestions.length}&difficulty=${encodeURIComponent(difficulty)}`;
                const text = `I scored ${score}/${quizQuestions.length} on the ${difficulty} quiz in the Garden of Eloquence! Can you beat it?\n${url}`;
                await navigator.clipboard.writeText(text);
                setCopiedLink(true);
                setTimeout(() => setCopiedLink(false), 2000);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-stone-300 text-sm font-serif text-stone-700 hover:bg-stone-100 transition-colors"
              data-testid="button-share-copy"
            >
              {copiedLink ? <Check className="w-4 h-4 text-green-600" /> : <LinkIcon className="w-4 h-4" />}
              {copiedLink ? "Copied!" : "Copy & Paste"}
            </button>
          </div>
        </div>

        {isPremium ? (
          <Link href="/challenge">
            <Button variant="outline" className="mt-6 min-w-[220px] font-serif border-primary/50 text-primary hover:bg-primary/10" data-testid="button-challenge-friend">
              <Users className="w-4 h-4 mr-2" /> Challenge a Friend
            </Button>
          </Link>
        ) : (
          <div className="w-full max-w-md mx-auto mt-2 p-5 bg-amber-50 border border-amber-200 rounded-xl text-left space-y-3" data-testid="upgrade-card-results">
            <div className="flex items-start gap-3">
              <Crown className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-serif font-semibold text-amber-900 text-base">
                  {score === quizQuestions.length
                    ? "Perfect score — ready for Scholar level?"
                    : score >= quizQuestions.length * 0.7
                    ? "Strong result — unlock the next challenge"
                    : "Unlimited practice awaits"}
                </p>
                <p className="text-sm text-amber-700 mt-1 leading-relaxed">
                  {score >= quizQuestions.length * 0.7
                    ? "You've shown real aptitude. Scholar & Master difficulty unlocks 161 more figures and harder questions — from £3.99/month or £9.99 one-time."
                    : "All 210 figures, unlimited daily questions, and Scholar & Master difficulty levels — from £3.99/month or £9.99 one-time."}
                </p>
              </div>
            </div>
            <Link href="/upgrade">
              <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-serif" data-testid="button-upgrade-results">
                <Crown className="w-4 h-4 mr-2" /> Unlock Scholar's License
              </Button>
            </Link>
          </div>
        )}

        <Button onClick={resetGame} className="mt-4 min-w-[220px] bg-primary text-primary-foreground font-serif">
          <RefreshCw className="w-4 h-4 mr-2" /> Return to Menu
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-4 space-y-6">
      {/* HUD */}
      <div className="flex justify-between items-center bg-card/80 backdrop-blur p-4 rounded-lg border border-stone-200 shadow-sm">
        <div className="flex items-center gap-4">
            <div className="flex flex-col">
                <span className="text-xs text-muted-foreground font-mono">YOU</span>
                <span className="text-2xl font-serif font-bold text-primary">{score}</span>
            </div>
        </div>

        <div className="flex flex-col items-center">
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">
                Question {currentQuestionIndex + 1} of {quizQuestions.length}
            </span>
            <div className="w-32 h-2 bg-stone-200 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-primary transition-all duration-500" 
                    style={{ width: `${((currentQuestionIndex) / quizQuestions.length) * 100}%` }}
                />
            </div>
        </div>

        {gameMode === "battle" && (
            <div className="flex items-center gap-4 text-right">
                <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-mono truncate max-w-[100px]">{opponentName}</span>
                    <span className="text-2xl font-serif font-bold text-stone-600">{opponentScore}</span>
                </div>
            </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card 
            className="border-stone-300 bg-card/60 shadow-lg backdrop-blur-sm overflow-hidden min-h-[400px] flex flex-col"
            onClick={handleQuizTap}
          >
            <CardHeader className="text-center py-8 pb-4 flex-grow flex flex-col justify-center">
              <CardTitle className="text-lg font-serif text-muted-foreground mb-6">
                Which figure is used here?
              </CardTitle>
              <blockquote className="text-2xl md:text-3xl font-serif italic text-foreground leading-relaxed px-4 md:px-12">
                "{selectedExamples[currentQuestionIndex]?.text || currentFigure?.example}"
              </blockquote>
              <p className="text-sm text-muted-foreground mt-6 font-medium">— {selectedExamples[currentQuestionIndex]?.source || currentFigure?.exampleSource}</p>
              <p className="text-xs text-muted-foreground/60 mt-4 md:hidden">Double-tap for focus</p>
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
                >
                  <span className="font-semibold">
                    {(() => {
                      const altName = option.alsoKnownAs?.split(',')[0].trim();
                      const isSingleWord = altName && !altName.includes(' ') && !altName.includes('-');
                      return isSingleWord ? `${option.name} (${altName})` : option.name;
                    })()}
                  </span>
                  {selectedAnswer === option.id && (
                    option.id === currentFigure?.id ? <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" /> : <XCircle className="w-6 h-6 text-red-600 shrink-0" />
                  )}
                </Button>
              ))}
            </CardContent>
            
            {(selectedAnswer || (gameMode === "battle" && opponentAnswered && !selectedAnswer)) && (
                <CardFooter className="bg-paper/80 border-t border-stone-200 p-4 flex-col gap-4 animate-in slide-in-from-bottom-2">
                    {selectedAnswer ? (
                        <div className="text-center space-y-4 w-full">
                          {showExplanations && (
                            <p className="text-stone-700 font-serif">
                              <span className="font-bold text-primary">{currentFigure?.name}:</span> {currentFigure?.definition}
                            </p>
                          )}
                          <div className="flex items-center justify-center gap-4">
                            <Button 
                              onClick={goToNextQuestion}
                              className="font-serif min-h-[48px] px-6"
                              data-testid="button-next-question"
                            >
                              {currentQuestionIndex < quizQuestions.length - 1 ? "Next Question" : "See Results"}
                            </Button>
                            {currentFigure && (
                              <ReportFigure
                                figureId={currentFigure.id}
                                figureName={currentFigure.name}
                                variant="text"
                                className="text-muted-foreground hover:text-foreground"
                              />
                            )}
                          </div>
                        </div>
                    ) : (
                        <p className="text-stone-500 font-serif italic text-sm flex items-center gap-2">
                            <Bot className="w-4 h-4" /> {opponentName} has answered...
                        </p>
                    )}
                </CardFooter>
            )}
          </Card>
        </motion.div>
      </AnimatePresence>

      {isFullscreen && (
        <div className="fixed inset-0 z-[100] bg-stone-100 flex flex-col overflow-y-auto" data-testid="fullscreen-quiz">
          <div className="sticky top-0 bg-stone-100 p-4 flex justify-between items-center z-10">
            <div className="text-sm text-muted-foreground font-serif">
              Question {currentQuestionIndex + 1} of {quizQuestions.length}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsFullscreen(false)}
              className="font-serif"
              data-testid="button-exit-quiz-fullscreen"
            >
              <Minimize2 className="w-5 h-5 mr-1" /> Exit
            </Button>
          </div>

          <div className="flex-1 flex items-start justify-center p-4 pt-0">
          <Card className="w-full max-w-lg border-2 border-stone-300 bg-white shadow-xl">
            <CardHeader className="text-center py-8">
              <CardTitle className="text-lg font-serif text-muted-foreground mb-6">
                Which figure is used here?
              </CardTitle>
              <blockquote className="text-2xl font-serif italic text-foreground leading-relaxed px-4">
                "{selectedExamples[currentQuestionIndex]?.text || currentFigure?.example}"
              </blockquote>
              <p className="text-sm text-muted-foreground mt-6 font-medium">
                — {selectedExamples[currentQuestionIndex]?.source || currentFigure?.exampleSource}
              </p>
            </CardHeader>
            
            <CardContent className="grid grid-cols-1 gap-3 p-6 bg-white/40">
              {options.map((option) => (
                <Button
                  key={option.id}
                  variant="outline"
                  className={cn(
                    "h-16 text-lg font-serif transition-all duration-300 justify-between px-6 whitespace-normal leading-tight text-left",
                    selectedAnswer === option.id
                      ? option.id === currentFigure?.id
                        ? "bg-emerald-100 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500"
                        : "bg-red-100 border-red-500 text-red-900 ring-1 ring-red-500"
                      : "hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
                  )}
                  onClick={() => handleAnswer(option.id)}
                  disabled={selectedAnswer !== null}
                >
                  <span className="font-semibold">
                    {(() => {
                      const altName = option.alsoKnownAs?.split(',')[0].trim();
                      const isSingleWord = altName && !altName.includes(' ') && !altName.includes('-');
                      return isSingleWord ? `${option.name} (${altName})` : option.name;
                    })()}
                  </span>
                  {selectedAnswer === option.id && (
                    option.id === currentFigure?.id ? <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" /> : <XCircle className="w-6 h-6 text-red-600 shrink-0" />
                  )}
                </Button>
              ))}
            </CardContent>

            {selectedAnswer && (
              <CardFooter className="bg-paper/80 border-t border-stone-200 p-4 flex-col gap-4">
                <div className="text-center space-y-4 w-full">
                  {showExplanations && (
                    <p className="text-stone-700 font-serif text-sm">
                      <span className="font-bold text-primary">{currentFigure?.name}:</span> {currentFigure?.definition}
                    </p>
                  )}
                  <Button 
                    onClick={goToNextQuestion}
                    className="font-serif min-h-[48px] px-6"
                  >
                    {currentQuestionIndex < quizQuestions.length - 1 ? "Next Question" : "See Results"}
                  </Button>
                </div>
              </CardFooter>
            )}
          </Card>
          </div>
        </div>
      )}
    </div>
  );
}
