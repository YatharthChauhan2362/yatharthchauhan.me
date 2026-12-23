import type { Metadata } from "next";
import { pageMeta, breadcrumb, talkEvents } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { SESSIONS } from "@/lib/talks";
import { Shell } from "@/components/sections";
import { StageHero, StageNumbers, Deck, SessionStack, Formats, InviteForm, QandA, Doors } from "@/components/pages/speaking";
import { ReviewsSection } from "@/components/ReviewsSection";

export const metadata: Metadata = pageMeta("Corporate training and speaking", "Corporate training, workshops, talks, 1:1 mentoring and certification coaching in cloud, AI and DevOps by Yatharth Chauhan: 1M+ learners, 250+ stages, Udemy instructor and AWS Community Builder. Invite him to speak, train your team or sponsor an event.", "/training");

export default function Training() {
  return (
    <Shell world="speaking">
      <JsonLd data={[breadcrumb("Training and speaking", "/training"), ...talkEvents(SESSIONS)]} />
      <StageHero />
      <StageNumbers />
      <Deck />
      <SessionStack />
      <Formats />
      <ReviewsSection title="What people say about my sessions" />
      <InviteForm />
      <QandA />
      <Doors />
    </Shell>
  );
}
