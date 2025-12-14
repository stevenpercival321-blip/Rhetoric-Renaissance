import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { UserProgress } from "@shared/schema";

export function useSpacedRepetition() {
  const queryClient = useQueryClient();

  const dueCardsQuery = useQuery<UserProgress[]>({
    queryKey: ["/api/flashcards/due"],
    staleTime: 60000,
  });

  const reviewMutation = useMutation({
    mutationFn: async ({ figureId, quality }: { figureId: string; quality: number }) => {
      const res = await apiRequest("POST", "/api/flashcards/review", { figureId, quality });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/flashcards/due"] });
      queryClient.invalidateQueries({ queryKey: ["/api/progress"] });
    },
  });

  return {
    dueCards: dueCardsQuery.data ?? [],
    isLoadingDue: dueCardsQuery.isLoading,
    recordReview: reviewMutation.mutate,
    isRecording: reviewMutation.isPending,
  };
}
