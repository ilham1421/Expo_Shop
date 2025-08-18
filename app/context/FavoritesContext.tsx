import React, { createContext, useContext, useMemo, useState } from "react";
import { getAllItemsMap } from "../data/catalog";

type FavoriteEntry = { id: string; size?: string };

export type FavoritesContextType = {
  ids: Set<string>;
  add: (id: string, size?: string) => void;
  remove: (id: string) => void;
  has: (id: string) => boolean;
  list: any[]; // includes { size? }
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined
);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<Map<string, FavoriteEntry>>(new Map());
  const map = useMemo(() => getAllItemsMap(), []);

  const ids = useMemo(() => new Set(Array.from(store.keys())), [store]);

  const value = useMemo<FavoritesContextType>(
    () => ({
      ids,
      add: (id: string, size?: string) =>
        setStore((prev) => {
          const next = new Map(prev);
          const existing = next.get(id) || { id };
          next.set(id, { ...existing, size });
          return next;
        }),
      remove: (id: string) =>
        setStore((prev) => {
          const next = new Map(prev);
          next.delete(id);
          return next;
        }),
      has: (id: string) => store.has(id),
      list: Array.from(store.values())
        .map((entry) => {
          const base = map.get(entry.id);
          if (!base) return undefined;
          return { ...base, size: entry.size } as any;
        })
        .filter(Boolean) as any[],
    }),
    [ids, map, store]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx)
    throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}
