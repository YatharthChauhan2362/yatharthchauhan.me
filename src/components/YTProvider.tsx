"use client";

/* Live YouTube numbers for client components. Filled once in the root layout from getYouTube(). */
import { createContext, useContext, type ReactNode } from "react";
import type { YTData } from "@/lib/yt";

const Ctx = createContext<YTData | null>(null);

export function YTProvider({ value, children }: { value: YTData; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useYT() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useYT must be used inside YTProvider");
  return v;
}

export { fmt } from "@/lib/format";
