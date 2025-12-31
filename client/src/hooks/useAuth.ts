import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, useEffect, useCallback, useRef } from "react";
import { isGuestMode, enableGuestMode, clearGuestData, hasAnyGuestData } from "@/lib/guestStorage";

interface User {
  id: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  profileImageUrl: string | null;
  isPremium: number;
  stripeCustomerId: string | null;
  isAdmin?: boolean;
}

export function useAuth() {
  const [isGuest, setIsGuest] = useState(() => isGuestMode());
  const queryClient = useQueryClient();
  const hasCleared = useRef(false);

  const { data: user, isLoading, refetch } = useQuery<User | null>({
    queryKey: ["/api/auth/user"],
    retry: false,
  });

  useEffect(() => {
    // Clear guest data whenever authenticated user exists and there's any leftover guest data
    // This handles cases where session persisted but old localStorage data remains
    if (user && !hasCleared.current && hasAnyGuestData()) {
      clearGuestData();
      setIsGuest(false);
      hasCleared.current = true;
      // Invalidate cached queries so fresh server data is fetched
      queryClient.invalidateQueries({ queryKey: ["/api/progress"] });
      queryClient.invalidateQueries({ queryKey: ["/api/quiz-results"] });
    }
  }, [user, queryClient]);

  const enterGuestMode = useCallback(() => {
    enableGuestMode();
    setIsGuest(true);
  }, []);

  const exitGuestMode = useCallback(() => {
    clearGuestData();
    setIsGuest(false);
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    isGuest,
    canAccess: !!user || isGuest,
    isPremium: !!user?.isPremium,
    isAdmin: !!user?.isAdmin,
    refetch,
    enterGuestMode,
    exitGuestMode,
  };
}
