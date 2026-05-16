"use client";

import { useState, useEffect, useCallback } from "react";
import { loadBadgesFromStorage, type StoredBadge } from "./useMint";

export function useBadges() {
  const [badges, setBadges] = useState<StoredBadge[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadBadges = useCallback(() => {
    setIsLoading(true);
    try {
      const stored = loadBadgesFromStorage();
      setBadges(stored);
    } catch {
      setBadges([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBadges();
  }, [loadBadges]);

  const clearBadges = useCallback(() => {
    localStorage.removeItem("campuspass_badges");
    setBadges([]);
  }, []);

  return { badges, isLoading, refetch: loadBadges, clearBadges };
}
