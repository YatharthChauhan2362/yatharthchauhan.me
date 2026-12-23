import "server-only";
/*
  Review storage in Supabase (table public.site_reviews, schema in db/site-reviews.sql).
  Server only: uses SUPABASE_SERVICE_ROLE_KEY over HTTPS (REST), which bypasses RLS. Nothing
  here is ever sent to the browser except approved rows, with display_name only.
  Approve or hide a review in the Supabase table editor by changing status.
  Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
*/
import { cacheLife } from "next/cache";

export type StoredReview = {
  display_name: string;
  rating: number;
  body: string;
  worked_with: string;
  created_at: string;
};

export type NewReview = Omit<StoredReview, "created_at"> & { email: string; consent_version: string };

const base = () => {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase is not configured");
  return { url: `${url.replace(/\/$/, "")}/rest/v1/site_reviews`, key };
};

/* First name and the first letter of the surname only ("Priya Sharma" -> "Priya S.") */
export function displayName(full: string) {
  const parts = full.trim().split(/\s+/);
  if (parts.length < 2) return parts[0] ?? "";
  return `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`;
}

export async function addReview(row: NewReview) {
  const { url, key } = base();
  const r = await fetch(url, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ ...row, status: "pending" }),
  });
  if (!r.ok) throw new Error(`supabase insert ${r.status}: ${(await r.text()).slice(0, 200)}`);
}

/* Approved reviews, newest first. Cached for minutes; on any failure the page still renders
   with the static reviews. */
export async function approvedReviews(): Promise<StoredReview[]> {
  "use cache";
  cacheLife("minutes");
  try {
    const { url, key } = base();
    const r = await fetch(`${url}?status=eq.approved&select=display_name,rating,body,worked_with,created_at&order=created_at.desc&limit=50`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!r.ok) throw new Error(`supabase read ${r.status}`);
    return (await r.json()) as StoredReview[];
  } catch (e) {
    console.error("approved reviews unavailable", e);
    return [];
  }
}
