import type { Metadata } from "next";
import { pageMeta, breadcrumb, talkEvents } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { SESSIONS } from "@/lib/talks";
import { Shell } from "@/components/sections";
import { StageHero, StageNumbers, Deck, SessionStack, Formats, Ticket, QandA, Doors } from "@/components/pages/speaking";

export const metadata: Metadata = pageMeta("Corporate training and speaking", "Corporate training, workshops, talks, 1:1 mentoring and certification coaching in cloud and AI by Yatharth Chauhan, technical trainer and AWS Community Builder.", "/training");

export default function Training() {
  return (
    <Shell world="speaking">
      <JsonLd data={[breadcrumb("Training and speaking", "/training"), ...talkEvents(SESSIONS)]} />
      <StageHero />
      <StageNumbers />
      <Deck />
      <SessionStack />
      <Formats />
      <Ticket />
      <QandA />
      <Doors />
    </Shell>
  );
}
