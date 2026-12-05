/*
  The sticky bar pinned to the bottom of every page (src/components/StickyCta.tsx).
  One per world, each pointing at what that page is for, so visitors can act from anywhere
  on the page. Facts and numbers come from site.ts; no new claims here.
*/
import { site } from "./site";
import { kk } from "./tools";

/* 1:1 WhatsApp chat with Yatharth, opened with a short message for the page they came from */
const wa = (text: string) => `https://wa.me/919724823602?text=${encodeURIComponent(text)}`;

export type StickyCtaConfig = {
  lead: string; // bold part of the line
  rest: string; // muted part of the line
  cta: string;
  href: string;
  sponsored?: boolean;
  side: { mark: string; href: string; label: string }; // round icon button beside the CTA
};

const youtube = site.socials.find((s) => s.mark === "youtube")?.stat ?? "";

export const stickyCtas: Record<string, StickyCtaConfig> = {
  home: {
    lead: "Talk to me",
    rest: "about AI, cloud or your next project",
    cta: "Send a message",
    href: "#contact",
    side: { mark: "whatsapp", href: wa("Hi Yatharth, I found you on your website and want to talk."), label: `Chat on WhatsApp, ${site.phone}` },
  },
  youtube: {
    lead: "Learn cloud and AI",
    rest: `with ${youtube}`,
    cta: "Subscribe",
    href: site.links.subscribe,
    side: { mark: "whatsapp", href: site.links.whatsapp, label: "Join the WhatsApp channel" },
  },
  business: {
    lead: "Building a product?",
    rest: "Tell me what you have in mind",
    cta: "Tell me about it",
    href: "#contact-project",
    side: { mark: "whatsapp", href: wa("Hi Yatharth, I want to talk about building a product."), label: `Chat on WhatsApp, ${site.phone}` },
  },
  brand: {
    lead: "Free 30 min call",
    rest: "on your personal brand",
    cta: "Book a free call",
    href: site.links.brandCall,
    side: { mark: "whatsapp", href: site.links.whatsappChat, label: `Chat on WhatsApp, ${site.phone}` },
  },
  developer: {
    lead: "Need an AI engineer?",
    rest: "Agents, cloud and DevOps",
    cta: "Tell me about it",
    href: "#contact-project",
    side: { mark: "github", href: site.links.github, label: "See my code on GitHub" },
  },
  design: {
    lead: "Need a product designed?",
    rest: "Screens first, then code",
    cta: "Tell me about it",
    href: "#contact-project",
    side: { mark: "whatsapp", href: wa("Hi Yatharth, I want to talk about a design project."), label: `Chat on WhatsApp, ${site.phone}` },
  },
  speaking: {
    lead: "Invite me",
    rest: "to speak, train your team or join your event",
    cta: "Invite me",
    href: "#contact-speak", // opens the lead pop-up
    side: { mark: "whatsapp", href: wa("Hi Yatharth, I want to plan a training for my team."), label: `Chat on WhatsApp, ${site.phone}` },
  },
  free: {
    lead: "Get new vouchers first",
    rest: "on the WhatsApp channel",
    cta: "Join free",
    href: site.links.whatsapp,
    side: { mark: "youtube", href: site.links.subscribe, label: "Subscribe on YouTube" },
  },
  tools: {
    lead: "Start free",
    rest: "on a Kubernetes playground",
    cta: "Open a playground",
    href: kk("/playgrounds/playground-kubernetes-multi-cluster", "sticky-playground"),
    sponsored: true,
    side: { mark: "whatsapp", href: wa("Hi Yatharth, can you help me plan my Kubernetes prep?"), label: `Chat on WhatsApp, ${site.phone}` },
  },
  gallery: {
    lead: "Want me at your event?",
    rest: "Talks, workshops and hands-on sessions",
    cta: "Invite me",
    href: "#contact-speak",
    side: { mark: "whatsapp", href: wa("Hi Yatharth, I saw your gallery and want to invite you to an event."), label: `Chat on WhatsApp, ${site.phone}` },
  },
  work: {
    lead: "Need something built?",
    rest: "Tell me what you have in mind",
    cta: "Tell me about it",
    href: "#contact-project",
    side: { mark: "whatsapp", href: wa("Hi Yatharth, I saw your work and want to talk about a project."), label: `Chat on WhatsApp, ${site.phone}` },
  },
  art: {
    lead: "Like a piece?",
    rest: "Tell me which one",
    cta: "Send a message",
    href: "#contact",
    side: { mark: "whatsapp", href: wa("Hi Yatharth, I saw your art and want to talk."), label: `Chat on WhatsApp, ${site.phone}` },
  },
};
