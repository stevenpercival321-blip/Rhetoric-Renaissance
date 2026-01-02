import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { figures, categories, Figure } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  Shuffle, 
  RotateCcw, 
  Check, 
  X,
  BookOpen,
  Lock,
  Crown,
  Scroll,
  Brain,
  Clock,
  LogIn,
  Maximize2,
  Minimize2,
  SlidersHorizontal,
  ChevronDown,
  GraduationCap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { useSpacedRepetition } from "@/hooks/useSpacedRepetition";
import { Link } from "wouter";
import { trackEvent } from "@/lib/analytics";
import { updateGuestFlashcardProgress, getGuestFlashcardProgress } from "@/lib/guestStorage";
import ExpertTip from "@/components/ExpertTip";

type Difficulty = "Apprentice" | "Scholar" | "Master" | "All";
type ExamLevelFilter = "All" | "GCSE" | "A-Level";

export default function Flashcards() {
  const { isPremium, user, isGuest, isAuthenticated } = useAuth();
  const { dueCards, recordReview, isLoadingDue } = useSpacedRepetition();
  
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("All");
  const [examLevelFilter, setExamLevelFilter] = useState<ExamLevelFilter>("All");
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [knownCards, setKnownCards] = useState<Set<string>>(new Set());
  const [learningCards, setLearningCards] = useState<Set<string>>(new Set());
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffledIndices, setShuffledIndices] = useState<number[]>([]);
  const [spacedRepMode, setSpacedRepMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const lastTapTime = useRef<number>(0);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const filteredFigures = useMemo(() => {
    let pool = figures;
    
    if (!isPremium) {
      pool = figures.filter(f => f.difficulty === "Apprentice");
    } else if (selectedDifficulty !== "All") {
      pool = figures.filter(f => f.difficulty === selectedDifficulty);
    }
    
    if (selectedCategory !== "All") {
      pool = pool.filter(f => f.category === selectedCategory);
    }
    
    // Filter by exam level
    if (examLevelFilter !== "All") {
      if (examLevelFilter === "GCSE") {
        pool = pool.filter(f => f.examLevel === "GCSE Core" || f.examLevel === "GCSE Higher");
      } else if (examLevelFilter === "A-Level") {
        pool = pool.filter(f => f.examLevel === "GCSE Core" || f.examLevel === "GCSE Higher" || f.examLevel === "A-Level");
      }
    }
    
    return pool;
  }, [isPremium, selectedDifficulty, selectedCategory, examLevelFilter]);

  const dueFigures = useMemo(() => {
    if (!user || dueCards.length === 0) return [];
    return dueCards
      .map(card => figures.find(f => f.id === card.figureId))
      .filter((f): f is Figure => f !== undefined);
  }, [user, dueCards]);

  const displayFigures = useMemo(() => {
    if (spacedRepMode && dueFigures.length > 0) {
      return dueFigures;
    }
    if (isShuffled && shuffledIndices.length === filteredFigures.length) {
      return shuffledIndices.map(i => filteredFigures[i]);
    }
    return filteredFigures;
  }, [filteredFigures, isShuffled, shuffledIndices, spacedRepMode, dueFigures]);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const deltaX = touchEndX - touchStartX.current;
    const deltaY = touchEndY - touchStartY.current;
    
    // Only trigger swipe if horizontal movement is greater than vertical (not scrolling)
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      if (deltaX > 0) {
        // Swipe right - go to previous card
        if (currentIndex > 0) {
          setCurrentIndex(prev => prev - 1);
          setIsFlipped(false);
        }
      } else {
        // Swipe left - go to next card
        if (currentIndex < displayFigures.length - 1) {
          setCurrentIndex(prev => prev + 1);
          setIsFlipped(false);
        }
      }
    }
    
    touchStartX.current = null;
    touchStartY.current = null;
  }, [currentIndex, displayFigures.length]);

  const currentFigure = displayFigures[currentIndex];

  const handleShuffle = useCallback(() => {
    trackEvent('flashcard_shuffle', 'Flashcards', `${filteredFigures.length} cards`);
    const indices = Array.from({ length: filteredFigures.length }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    setShuffledIndices(indices);
    setIsShuffled(true);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [filteredFigures.length]);

  const handleNext = () => {
    if (currentIndex < displayFigures.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setIsFlipped(false);
    }
  };

  const handleFlip = () => {
    setIsFlipped(prev => {
      const newState = !prev;
      if (newState && currentFigure) {
        trackEvent('flashcard_flip', 'Flashcards', currentFigure.name);
      }
      return newState;
    });
  };

  const handleCardTap = useCallback(() => {
    const now = Date.now();
    const timeSinceLastTap = now - lastTapTime.current;
    
    if (timeSinceLastTap < 300 && timeSinceLastTap > 0) {
      setIsFullscreen(true);
      trackEvent('flashcard_focus_mode', 'Flashcards', 'double_tap');
    } else {
      handleFlip();
    }
    
    lastTapTime.current = now;
  }, [handleFlip]);

  const handleKnown = () => {
    if (currentFigure) {
      trackEvent('flashcard_known', 'Flashcards', currentFigure.name);
      setKnownCards(prev => new Set(Array.from(prev).concat(currentFigure.id)));
      setLearningCards(prev => {
        const next = new Set(prev);
        next.delete(currentFigure.id);
        return next;
      });
      if (user) {
        recordReview({ figureId: currentFigure.id, quality: 4 });
      } else if (isGuest) {
        updateGuestFlashcardProgress(currentFigure.id, 'known');
      }
    }
    handleNext();
  };

  const handleLearning = () => {
    if (currentFigure) {
      trackEvent('flashcard_learning', 'Flashcards', currentFigure.name);
      setLearningCards(prev => new Set(Array.from(prev).concat(currentFigure.id)));
      setKnownCards(prev => {
        const next = new Set(prev);
        next.delete(currentFigure.id);
        return next;
      });
      if (user) {
        recordReview({ figureId: currentFigure.id, quality: 2 });
      } else if (isGuest) {
        updateGuestFlashcardProgress(currentFigure.id, 'learning');
      }
    }
    handleNext();
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnownCards(new Set());
    setLearningCards(new Set());
    setIsShuffled(false);
    setShuffledIndices([]);
    setSelectedCategory("All");
    setSelectedDifficulty("All");
    setExamLevelFilter("All");
    setSpacedRepMode(false);
  };

  const handleExamLevelChange = (level: ExamLevelFilter) => {
    setExamLevelFilter(level);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const toggleSpacedRepMode = () => {
    setSpacedRepMode(prev => !prev);
    setCurrentIndex(0);
    setIsFlipped(false);
    trackEvent('flashcard_spaced_rep_toggle', 'Flashcards', spacedRepMode ? 'off' : 'on');
  };

  useEffect(() => {
    if (isGuest) {
      const progress = getGuestFlashcardProgress();
      setKnownCards(new Set(progress.known));
      setLearningCards(new Set(progress.learning));
    }
  }, [isGuest]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleDifficultyChange = (difficulty: Difficulty) => {
    setSelectedDifficulty(difficulty);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  if (displayFigures.length === 0) {
    return (
      <div className="max-w-2xl mx-auto mt-8 text-center space-y-6">
        <BookOpen className="w-16 h-16 mx-auto text-muted-foreground" />
        <h2 className="text-3xl font-serif font-bold text-primary">No Cards Found</h2>
        <p className="text-muted-foreground font-serif">
          Try selecting a different category or difficulty level.
        </p>
        <Button onClick={handleReset} className="font-serif">
          <RotateCcw className="w-4 h-4 mr-2" /> Reset Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-serif font-bold text-primary">Flashcards</h2>
        <p className="text-muted-foreground font-serif">Flip cards to reveal definitions and test your memory.</p>
      </div>

      {isGuest && (
        <div className="bg-gradient-to-r from-primary/5 via-amber-50/50 to-primary/5 border border-primary/20 rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm font-serif text-stone-600">
            Your progress is saved on this device. <span className="font-medium">Sign in to sync across devices.</span>
          </p>
          <a href="/login">
            <Button size="sm" className="font-serif" data-testid="button-flashcard-signin">
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Button>
          </a>
        </div>
      )}

      <ExpertTip />

      {/* Mobile: Collapsible filters button */}
      <div className="md:hidden">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className="w-full font-serif flex items-center justify-center gap-2"
          data-testid="button-toggle-filters"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          <ChevronDown className={cn("w-4 h-4 transition-transform", showFilters && "rotate-180")} />
        </Button>
      </div>

      {/* Filters - always visible on desktop, collapsible on mobile */}
      <div className={cn("space-y-4", !showFilters && "hidden md:block")}>
        {user && (
          <div className="flex justify-center gap-2">
            <Button
              variant={spacedRepMode ? "default" : "outline"}
              size="sm"
              onClick={toggleSpacedRepMode}
              className={cn("font-serif", spacedRepMode && "bg-purple-600 hover:bg-purple-700")}
              data-testid="button-spaced-rep-mode"
            >
              <Brain className="w-4 h-4 mr-2" />
              Spaced Repetition
              {dueFigures.length > 0 && (
                <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-xs">
                  {dueFigures.length} due
                </span>
              )}
            </Button>
          </div>
        )}

        {spacedRepMode && dueFigures.length === 0 && (
          <div className="text-center p-6 bg-purple-50 rounded-lg border border-purple-200">
            <Clock className="w-10 h-10 mx-auto text-purple-400 mb-2" />
            <p className="font-serif text-purple-800">All caught up!</p>
            <p className="text-sm text-purple-600 font-serif">No cards due for review. Start studying to build your deck.</p>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setSpacedRepMode(false)} 
              className="mt-3 font-serif"
            >
              Browse All Cards
            </Button>
          </div>
        )}

        {!spacedRepMode && (
          <>
            <div className="space-y-2">
              <p className="text-sm font-serif text-muted-foreground text-center">Exam Level</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {(["All", "GCSE", "A-Level"] as ExamLevelFilter[]).map((level) => (
                  <Button
                    key={level}
                    variant={examLevelFilter === level ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleExamLevelChange(level)}
                    className="font-serif"
                    data-testid={`button-exam-${level.toLowerCase()}`}
                  >
                    <GraduationCap className="w-3 h-3 mr-1" />
                    {level}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {(["All", "Apprentice", "Scholar", "Master"] as Difficulty[]).map((level) => {
                const isLocked = !isPremium && level !== "Apprentice" && level !== "All";
                return (
                  <Button
                    key={level}
                    variant={selectedDifficulty === level ? "default" : "outline"}
                    size="sm"
                    onClick={() => !isLocked && handleDifficultyChange(level)}
                    className={cn("font-serif", isLocked && "opacity-60 cursor-not-allowed")}
                    disabled={isLocked}
                    data-testid={`button-difficulty-${level.toLowerCase()}`}
                  >
                    {level === "Master" && <Crown className="w-3 h-3 mr-1 text-amber-500" />}
                    {level === "Scholar" && <BookOpen className="w-3 h-3 mr-1 text-blue-500" />}
                    {level === "Apprentice" && <Scroll className="w-3 h-3 mr-1" />}
                    {isLocked && <Lock className="w-3 h-3 mr-1" />}
                    {level}
                  </Button>
                );
              })}
            </div>

            {!isPremium && (
              <p className="text-sm text-amber-600 font-serif text-center">
                <Link href="/upgrade" className="underline hover:no-underline">Upgrade</Link> to access Scholar & Master cards
              </p>
            )}

            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleCategoryChange(category)}
                  className="font-serif text-xs"
                  data-testid={`button-category-${category.toLowerCase()}`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex justify-between items-center text-sm text-muted-foreground font-serif px-2">
        <span>Card {currentIndex + 1} of {displayFigures.length}</span>
        <div className="flex gap-4">
          <span className="text-emerald-600">Known: {knownCards.size}</span>
          <span className="text-amber-600">Learning: {learningCards.size}</span>
        </div>
      </div>

      <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / displayFigures.length) * 100}%` }}
        />
      </div>

      <div 
        className="relative" 
        style={{ perspective: "1000px" }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentFigure?.id}-${currentIndex}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="relative cursor-pointer select-none"
              onClick={handleCardTap}
              style={{ 
                transformStyle: "preserve-3d",
                transition: "transform 0.6s",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
              }}
              data-testid="flashcard"
            >
              {/* Front of card */}
              <Card 
                className={cn(
                  "min-h-[350px] flex flex-col justify-center border-2 transition-colors",
                  knownCards.has(currentFigure?.id || "") && "border-emerald-300 bg-emerald-50/50",
                  learningCards.has(currentFigure?.id || "") && "border-amber-300 bg-amber-50/50",
                  !knownCards.has(currentFigure?.id || "") && !learningCards.has(currentFigure?.id || "") && "border-stone-300 bg-card/80"
                )}
                style={{ backfaceVisibility: "hidden" }}
              >
                <CardContent className="p-8 text-center">
                  <div className="space-y-4">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground font-mono">
                      {currentFigure?.category} • {currentFigure?.difficulty}
                    </p>
                    <h3 className="text-3xl md:text-4xl font-serif font-bold text-primary">
                      {currentFigure?.name}
                    </h3>
                    <p className="text-sm text-muted-foreground font-serif italic">
                      ({currentFigure?.pronunciation})
                    </p>
                    <p className="text-sm text-muted-foreground font-serif mt-8">
                      Tap to flip • Double-tap for Focus Mode
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Back of card */}
              <Card 
                className={cn(
                  "min-h-[350px] flex flex-col justify-center border-2 transition-colors absolute inset-0",
                  knownCards.has(currentFigure?.id || "") && "border-emerald-300 bg-emerald-50/50",
                  learningCards.has(currentFigure?.id || "") && "border-amber-300 bg-amber-50/50",
                  !knownCards.has(currentFigure?.id || "") && !learningCards.has(currentFigure?.id || "") && "border-stone-300 bg-card/80"
                )}
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <CardContent className="p-8 text-center">
                  <div className="space-y-4 max-h-[300px] overflow-y-auto">
                    <h3 className="text-xl font-serif font-bold text-primary">
                      {currentFigure?.name}
                    </h3>
                    <p className="text-base font-serif text-foreground leading-relaxed">
                      {currentFigure?.definition}
                    </p>
                    <div className="pt-4 border-t border-stone-200">
                      <blockquote className="text-sm font-serif italic text-stone-600">
                        "{currentFigure?.example}"
                      </blockquote>
                      <p className="text-xs text-muted-foreground mt-1">
                        — {currentFigure?.exampleSource}
                      </p>
                    </div>
                    {isPremium && currentFigure?.additionalExamples && currentFigure.additionalExamples.length > 0 && (
                      <div className="pt-3 border-t border-stone-200 space-y-2">
                        <p className="text-xs font-medium text-primary/70 uppercase tracking-wide flex items-center justify-center gap-1">
                          <Crown className="w-3 h-3" /> More Examples
                        </p>
                        {currentFigure.additionalExamples.slice(0, 2).map((ex, i) => (
                          <div key={i} className="text-left">
                            <blockquote className="text-xs font-serif italic text-stone-500">
                              "{ex.text}"
                            </blockquote>
                            <p className="text-xs text-muted-foreground text-right">— {ex.source}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    {!isPremium && currentFigure?.additionalExamples && currentFigure.additionalExamples.length > 0 && (
                      <div className="pt-3 border-t border-stone-200">
                        <Link href="/upgrade">
                          <div className="flex items-center justify-center gap-1 text-xs text-amber-600 hover:text-amber-700" data-testid="link-unlock-flashcard-examples">
                            <Lock className="w-3 h-3" />
                            <span>+{currentFigure.additionalExamples.length} more examples with Scholar's License</span>
                          </div>
                        </Link>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-2">
        <Button
          variant="outline"
          size="lg"
          onClick={handleLearning}
          className="font-serif text-amber-700 border-amber-300 hover:bg-amber-50"
          data-testid="button-still-learning"
        >
          <X className="w-4 h-4 mr-2" /> Still Learning
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={handleKnown}
          className="font-serif text-emerald-700 border-emerald-300 hover:bg-emerald-50"
          data-testid="button-know-it"
        >
          <Check className="w-4 h-4 mr-2" /> Know It
        </Button>
      </div>

      <div className="flex justify-center gap-2">
        <Button
          variant="ghost"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="font-serif"
          data-testid="button-previous-card"
        >
          <ChevronLeft className="w-5 h-5" /> Previous
        </Button>
        <Button
          variant="ghost"
          onClick={handleShuffle}
          className="font-serif"
          data-testid="button-shuffle"
        >
          <Shuffle className="w-4 h-4 mr-2" /> Shuffle
        </Button>
        <Button
          variant="ghost"
          onClick={handleReset}
          className="font-serif"
          data-testid="button-reset-flashcards"
        >
          <RotateCcw className="w-4 h-4 mr-2" /> Reset
        </Button>
        <Button
          variant="ghost"
          onClick={handleNext}
          disabled={currentIndex === displayFigures.length - 1}
          className="font-serif"
          data-testid="button-next-card"
        >
          Next <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex justify-center mt-4">
        <Button
          variant="outline"
          onClick={() => setIsFullscreen(true)}
          className="font-serif"
          data-testid="button-fullscreen-mode"
        >
          <Maximize2 className="w-4 h-4 mr-2" /> Focus Mode
        </Button>
      </div>

      {isFullscreen && (
        <div className="fixed inset-0 z-[100] bg-stone-100 flex flex-col items-center justify-center p-4" data-testid="fullscreen-flashcards">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 font-serif z-10"
            data-testid="button-exit-fullscreen"
          >
            <Minimize2 className="w-5 h-5 mr-1" /> Exit
          </Button>

          <div className="text-center mb-4 text-sm text-muted-foreground font-serif">
            {currentIndex + 1} / {displayFigures.length}
          </div>

          <div 
            className="w-full max-w-lg flex-1 flex items-center" 
            style={{ perspective: "1000px" }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <motion.div
              key={`fullscreen-${currentFigure?.id}-${currentIndex}`}
              className="w-full"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.2 }}
            >
              <div
                className="relative cursor-pointer select-none"
                onClick={handleFlip}
                style={{ 
                  transformStyle: "preserve-3d",
                  transition: "transform 0.6s",
                  transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
                }}
              >
                <Card className="min-h-[450px] flex flex-col justify-center border-2 border-stone-300 bg-white shadow-xl" style={{ backfaceVisibility: "hidden" }}>
                  <CardContent className="p-8 text-center">
                    <div className="space-y-4">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-mono">
                        {currentFigure?.category} • {currentFigure?.difficulty}
                      </p>
                      <h3 className="text-4xl font-serif font-bold text-primary">
                        {currentFigure?.name}
                      </h3>
                      <p className="text-sm text-muted-foreground font-serif italic">
                        ({currentFigure?.pronunciation})
                      </p>
                      <p className="text-sm text-muted-foreground font-serif mt-8">
                        Tap to flip • Swipe to navigate
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="min-h-[450px] flex flex-col justify-center border-2 border-stone-300 bg-white shadow-xl absolute inset-0" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                  <CardContent className="p-8 text-center">
                    <div className="space-y-4 max-h-[400px] overflow-y-auto">
                      <h3 className="text-2xl font-serif font-bold text-primary">
                        {currentFigure?.name}
                      </h3>
                      <p className="text-lg font-serif text-foreground leading-relaxed">
                        {currentFigure?.definition}
                      </p>
                      <div className="pt-4 border-t border-stone-200">
                        <blockquote className="text-base font-serif italic text-stone-600">
                          "{currentFigure?.example}"
                        </blockquote>
                        <p className="text-sm text-muted-foreground mt-1">
                          — {currentFigure?.exampleSource}
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground font-serif pt-4">
                        Swipe left for next • Swipe right for previous
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}
