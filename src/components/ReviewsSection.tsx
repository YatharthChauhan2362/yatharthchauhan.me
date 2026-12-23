/*
  Server wrapper for the Reviews section: approved submissions (Supabase, src/lib/review-store.ts)
  first, then the reviews from yatricloud.com in src/lib/reviews.ts.
*/
import { Reviews } from "./Reviews";
import { approvedReviews } from "@/lib/review-store";
import { reviews as learnerReviews, type Review } from "@/lib/reviews";

export async function ReviewsSection({ title }: { title?: string }) {
  const stored = await approvedReviews();
  const fromForm: Review[] = stored.map((r) => ({
    name: r.display_name,
    country: "",
    rating: r.rating,
    text: r.body,
    date: r.created_at.slice(0, 10),
    named: false,
  }));
  return <Reviews title={title} items={[...fromForm, ...learnerReviews]} />;
}
