import { useQuery } from "@tanstack/react-query";
import { useState, useEffect, useCallback } from "react";
import { isGuestMode, enableGuestMode, disableGuestMode } from "@/lib/guestStorage";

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

  const { data: user, isLoading, refetch } = useQuery<User | null>({
    queryKey: ["/api/auth/user"],
    retry: false,
  });

  useEffect(() => {
    if (user && isGuest) {
      disableGuestMode();
      setIsGuest(false);
    }
  }, [user, isGuest]);

  const enterGuestMode = useCallback(() => {
    enableGuestMode();
    setIsGuest(true);
  }, []);

  const exitGuestMode = useCallback(() => {
    disableGuestMode();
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
