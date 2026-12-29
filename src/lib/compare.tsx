import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { productBySlug } from "@/data/catalog";

export const MAX_COMPARE = 3;
const STORAGE_KEY = "otronix-compare";

export type CompareResult = "added" | "removed" | "full";

/** Adds or removes a product; a fourth product is refused. */
export function toggleCompare(
  list: readonly string[],
  slug: string,
): { list: string[]; result: CompareResult } {
  if (list.includes(slug)) return { list: list.filter((item) => item !== slug), result: "removed" };
  if (list.length >= MAX_COMPARE) return { list: [...list], result: "full" };
  return { list: [...list, slug], result: "added" };
}

type CompareContextValue = {
  slugs: string[];
  toggle: (slug: string) => CompareResult;
  remove: (slug: string) => void;
  clear: () => void;
};

const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);

  // Read after hydration so the server and first client render agree.
  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(stored)) {
        setSlugs(
          stored
            .filter((item): item is string => typeof item === "string" && !!productBySlug(item))
            .slice(0, MAX_COMPARE),
        );
      }
    } catch {
      // Storage unavailable: comparison still works for this page view.
    }
  }, []);

  const save = useCallback((next: string[]) => {
    setSlugs(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore: see above.
    }
  }, []);

  const value = useMemo<CompareContextValue>(
    () => ({
      slugs,
      toggle: (slug) => {
        const { list, result } = toggleCompare(slugs, slug);
        if (result !== "full") save(list);
        return result;
      },
      remove: (slug) => save(slugs.filter((item) => item !== slug)),
      clear: () => save([]),
    }),
    [slugs, save],
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare(): CompareContextValue {
  const value = useContext(CompareContext);
  if (!value) throw new Error("useCompare must be used inside CompareProvider");
  return value;
}
