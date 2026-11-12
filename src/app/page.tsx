import { Shell, Sheet, Num, ServiceStack, WorkShowcase, StatTrio, LogoCards, FAQ, TextLink, In } from "@/components/sections";
import { StackCloud, WorldCards, MoreDoors, ThumbGrid } from "@/components/home";
import { Hero, Hello, IntroBento, Flow } from "@/components/hero";
import { Connect, PassionBanner } from "@/components/connect";
import { StartHere } from "@/components/StartHere";
import type { Metadata } from "next";
import { site, work } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { profilePage, faqPage } from "@/lib/seo";
import { HOME_FAQ } from "@/lib/faq";

export const metadata: Metadata = {
  title: { absolute: `${site.name} · AI engineer and founder of Yatri Cloud` },
  alternates: { canonical: "/" },
};
import { getYouTube } from "@/lib/yt";
import { fmt } from "@/lib/format";

export default async function Home() {
  const yt = await getYouTube();
  return (
    <Shell>
      <JsonLd data={[profilePage(), faqPage(HOME_FAQ)]} />
      <Hero />
      <StartHere />
      <Hello />
      <IntroBento />

      {/* what I do + stack */}
      <div className="mx-2 grid gap-2 md:mx-3 md:grid-cols-2">
        <section className="sheet px-6 py-16">
          <h2 className="display mb-12 text-center text-[clamp(1.5rem,min(calc(2.2*var(--vw)),calc(3.52*var(--vh))),2rem)] font-medium">What I do</h2>
          <ServiceStack
            items={[
              { title: "AI engineering", mark: "claude", body: "Agents, RAG and LLM features that run in production.", tags: ["Agentic AI", "LangGraph", "Claude", "RAG", "MCP"] },
              { title: "Cloud & DevOps", mark: "kubernetes", body: "Architecture, CI/CD and cost control on AWS and Azure.", tags: ["AWS", "Azure", "Kubernetes", "Terraform"] },
              { title: "Product & UX", mark: "figma", body: "Brand, UI and websites through UImitra.", tags: ["UI/UX", "Branding", "Web design", "SaaS"] },
              { title: "Creator growth", mark: "youtube", body: "LinkedIn, YouTube and Instagram systems that bring leads.", tags: ["LinkedIn", "YouTube", "Content", "Sponsorships"] },
            ]}
          />
          <div className="mt-12 text-center"><TextLink href="#worlds">See all services</TextLink></div>
        </section>
        <section className="sheet px-6 py-16">
          <h2 className="display mb-0 text-center text-[clamp(1.5rem,min(calc(2.2*var(--vw)),calc(3.52*var(--vh))),2rem)] font-medium">My stack</h2>
          <StackCloud />
          <p className="label mx-auto max-w-[340px] text-center leading-relaxed">70 credentials across AWS, Azure, Claude, GitHub and Google.</p>
        </section>
      </div>

      {/* work */}
      <Sheet className="mt-2 px-6 py-20 md:px-12">
        <h2 className="display mb-0 text-center text-[clamp(1.5rem,min(calc(2.2*var(--vw)),calc(3.52*var(--vh))),2rem)] font-medium">Featured work</h2>
        <WorkShowcase items={work} />
        <div className="text-center"><TextLink href="/business">All work</TextLink></div>
      </Sheet>

      {/* worlds */}
      <section id="worlds" className="mx-auto max-w-[1200px] px-4 py-28">
        <In><h2 className="display mx-auto mb-14 max-w-xl text-center text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)]">Six ways to work with me</h2></In>
        <WorldCards />
        <MoreDoors />
      </section>

      {/* youtube */}
      <Sheet className="px-6 py-20 md:px-12">
        <In><h2 className="display mx-auto mb-14 max-w-xl text-center text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)]"><Num>{fmt(yt.views)}</Num> views of free vouchers and credits</h2></In>
        <ThumbGrid />
        <div className="mt-12 text-center"><TextLink href={`${site.links.subscribe}`}>Subscribe</TextLink></div>
      </Sheet>

      {/* approach */}
      <section className="px-4 py-28">
        <In><h2 className="display mx-auto mb-20 max-w-xl text-center text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)]">Here&apos;s how it works</h2></In>
        <Flow
          items={[
            { t: "Discover", b: "One call to understand your goal, users and constraints." },
            { t: "Design", b: "Screens and architecture agreed before code." },
            { t: "Deliver", b: "Weekly releases, then handover of code and docs." },
          ]}
        />
      </section>

      {/* numbers + credentials */}
      <Sheet className="px-6 py-24 md:px-12">
        <StatTrio
          items={[
            { value: 2.13, decimals: 2, suffix: "M", label: "LinkedIn impressions in 12 months" },
            { value: 10000, suffix: "+", label: "Learners certified through Yatri Cloud" },
            { value: 70, label: "Certifications earned" },
          ]}
        />
        <div className="mt-24">
          <h2 className="display mb-10 text-center text-[clamp(1.5rem,min(calc(2.2*var(--vw)),calc(3.52*var(--vh))),2rem)] font-medium">Recognition</h2>
          <LogoCards
            items={[
              { mark: "aws", label: "AWS Community Builder" },
              { mark: "claude", label: "Claude Certified Architect" },
              { mark: "microsoft", label: "21 Microsoft certifications" },
              { mark: "anthropic", label: "Claude for Startups, 2026" },
            ]}
          />
        </div>
      </Sheet>

      <PassionBanner />
      <Connect socials={false} />

      {/* faq */}
      <section className="px-4 py-28">
        <h2 className="display mb-10 text-center text-[clamp(1.5rem,min(calc(2.2*var(--vw)),calc(3.52*var(--vh))),2rem)] font-medium">Common questions</h2>
        <FAQ items={HOME_FAQ} />
      </section>
    </Shell>
  );
}
