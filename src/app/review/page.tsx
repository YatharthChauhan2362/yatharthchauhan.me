import type { Metadata } from "next";
import { Shell } from "@/components/sections";
import { pageMeta } from "@/lib/seo";
import { ReviewFlow } from "@/components/ReviewFlow";

export const metadata: Metadata = pageMeta("Leave a review", "Share your experience of a training, talk or session with Yatharth Chauhan. One question at a time.", "/review");

export default function Review() {
  return (
    <Shell>
      <div className="sheet mx-2 mt-2 px-5 md:mx-3 md:px-12">
        <ReviewFlow />
      </div>
    </Shell>
  );
}
