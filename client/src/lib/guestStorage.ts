const GUEST_MODE_KEY = "wit_word_guest_mode";
const GUEST_QUIZ_RESULTS_KEY = "wit_word_guest_quiz_results";
const GUEST_FLASHCARD_PROGRESS_KEY = "wit_word_guest_flashcard_progress";

export interface GuestQuizResult {
  id: string;
  gameMode: string;
  difficulty: string;
  questionCount: number;
  score: number;
  completedAt: string;
}

export interface GuestFlashcardProgress {
  figureId: string;
  known: boolean;
  lastReviewed: string;
}

export function isGuestMode(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(GUEST_MODE_KEY) === "true";
}

export function enableGuestMode(): void {
  localStorage.setItem(GUEST_MODE_KEY, "true");
}

export function disableGuestMode(): void {
  localStorage.removeItem(GUEST_MODE_KEY);
}

export function getGuestQuizResults(): GuestQuizResult[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(GUEST_QUIZ_RESULTS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveGuestQuizResult(result: Omit<GuestQuizResult, "id" | "completedAt">): GuestQuizResult {
  const results = getGuestQuizResults();
  const newResult: GuestQuizResult = {
    ...result,
    id: `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    completedAt: new Date().toISOString(),
  };
  results.push(newResult);
  localStorage.setItem(GUEST_QUIZ_RESULTS_KEY, JSON.stringify(results));
  return newResult;
}

export function getGuestFlashcardProgress(): GuestFlashcardProgress[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(GUEST_FLASHCARD_PROGRESS_KEY);
  return data ? JSON.parse(data) : [];
}

export function updateGuestFlashcardProgress(figureId: string, known: boolean): void {
  const progress = getGuestFlashcardProgress();
  const existing = progress.findIndex(p => p.figureId === figureId);
  const entry: GuestFlashcardProgress = {
    figureId,
    known,
    lastReviewed: new Date().toISOString(),
  };
  
  if (existing >= 0) {
    progress[existing] = entry;
  } else {
    progress.push(entry);
  }
  
  localStorage.setItem(GUEST_FLASHCARD_PROGRESS_KEY, JSON.stringify(progress));
}

export function clearGuestData(): void {
  localStorage.removeItem(GUEST_MODE_KEY);
  localStorage.removeItem(GUEST_QUIZ_RESULTS_KEY);
  localStorage.removeItem(GUEST_FLASHCARD_PROGRESS_KEY);
}

export function getGuestStats(): { quizzesTaken: number; cardsReviewed: number; bestScore: number } {
  const quizResults = getGuestQuizResults();
  const flashcardProgress = getGuestFlashcardProgress();
  
  const bestScore = quizResults.length > 0 
    ? Math.max(...quizResults.map(r => Math.round((r.score / r.questionCount) * 100)))
    : 0;
  
  return {
    quizzesTaken: quizResults.length,
    cardsReviewed: flashcardProgress.length,
    bestScore,
  };
}
