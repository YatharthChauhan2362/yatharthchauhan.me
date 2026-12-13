/*
  "Free this week": free certification vouchers, cloud credits, student offers and AI hackathon
  perks. Every item is checked on its official page; `checked` is that date. Update this file
  from the weekly trend scout (LinkedIn/references/free-this-week-*.json), verified items only.
  Items whose deadline has passed hide themselves on the page.
  Pipeline: trend scout -> content/free/inbox/*.json -> scripts/free-sync.mjs (validate,
  check official link, dedupe, drop expired) -> src/data/free.json -> push -> Vercel.
*/
export type FreeKind = "Voucher" | "Credits" | "Students" | "Hackathon";
export type FreeItem = {
  id: string;
  title: string;
  vendor: string;
  mark: string; // Logo.tsx name
  kind: FreeKind;
  value: string; // the headline benefit, short
  stub: string; // big number on the coupon stub
  stubLabel: string; // what the number means
  who: string;
  india: "Yes" | "Check eligibility";
  deadline: string | null; // ISO date (inclusive, IST) or null = ongoing
  steps: string[];
  link: string;
  linkLabel: string;
  checked: string; // ISO date
  note?: string;
};

/* Data lives in src/data/free.json, written by scripts/free-sync.mjs (daily GitHub Action). */
import data from "@/data/free.json";

export const FREE_UPDATED: string = data.updated;
export const freeItems = data.items as FreeItem[];
