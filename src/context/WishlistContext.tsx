"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

interface WishlistContextValue {
  favorites: string[];
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
  setFavoritesFromMember: (slugs: string[]) => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

const STORAGE_KEY = "onesuch_favorites";
const MEMBER_EMAIL_KEY = "onesuch_member_email";

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const localList: string[] = raw ? JSON.parse(raw) : [];
      if (Array.isArray(localList)) {
        setFavorites(localList);
      }

      const memberEmail = localStorage.getItem(MEMBER_EMAIL_KEY);
      if (memberEmail) {
        fetch(`/api/members?email=${encodeURIComponent(memberEmail)}`)
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (data?.member?.favorites && Array.isArray(data.member.favorites)) {
              const merged = Array.from(new Set([...(localList || []), ...data.member.favorites]));
              setFavorites(merged);
              localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
              if (merged.length !== data.member.favorites.length) {
                fetch("/api/members", {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ email: memberEmail, favorites: merged }),
                }).catch(() => {});
              }
            }
          })
          .catch(() => {});
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites, hydrated]);

  const syncToMember = useCallback((next: string[]) => {
    try {
      const memberEmail = localStorage.getItem(MEMBER_EMAIL_KEY);
      if (memberEmail) {
        fetch("/api/members", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: memberEmail, favorites: next }),
        }).catch(() => {});
      }
    } catch {
      // ignore
    }
  }, []);

  const isFavorite = useCallback(
    (slug: string) => favorites.includes(slug),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (slug: string) => {
      setFavorites((prev) => {
        const next = prev.includes(slug)
          ? prev.filter((s) => s !== slug)
          : [...prev, slug];
        syncToMember(next);
        return next;
      });
    },
    [syncToMember]
  );

  const setFavoritesFromMember = useCallback(
    (slugs: string[]) => {
      setFavorites((prev) => {
        const merged = Array.from(new Set([...prev, ...slugs]));
        syncToMember(merged);
        return merged;
      });
    },
    [syncToMember]
  );

  return (
    <WishlistContext.Provider
      value={{ favorites, isFavorite, toggleFavorite, setFavoritesFromMember }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return ctx;
}
