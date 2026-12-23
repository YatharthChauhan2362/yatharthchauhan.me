"use client";

/*
  /developer sections. Engineer feel: IDE, terminal, agent graph, git log.
  Signature: the terminal in the hero takes real commands and moves you around the page.
  Facts come from the brief, src/lib/site.ts and the home experience list.
*/

import { AnimatePresence, motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { EASE, useScrollProgress } from "../motion";
import { Mark, LABELS } from "../Logo";
import Image from "next/image";
import { In } from "../sections";
import { site, stats } from "@/lib/site";
import { AppFilms } from "./design-work";

const MONO = "font-[ui-monospace,SFMono-Regular,Menlo,monospace]";
const r2 = (n: number) => Math.round(n * 100) / 100;
/* deterministic pseudo random, safe for SSR */
const hash = (i: number) => {
  let x = (i + 1) * 2654435761;
  x ^= x >>> 15;
  x = Math.imul(x, 2246822519);
  x ^= x >>> 13;
  return ((x >>> 0) % 1000) / 1000;
};
const hex = (i: number) => {
  let x = Math.imul((i + 7) ^ 0x5bd1e995, 2654435761);
  x ^= x >>> 13;
  x = Math.imul(x, 0x27d4eb2d);
  return ((x >>> 0) | 0x10000000).toString(16).slice(1, 8);
};

function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <In><h2 className={`display max-w-2xl text-[clamp(2rem,min(calc(4*var(--vw)),calc(6.4*var(--vh))),3.4rem)] ${className}`}>{children}</h2></In>;
}

/* ---------------- tiny python highlighter ---------------- */
const TOK = /(#.*$|"[^"]*"|\b(?:from|import|for|in|return)\b|\b[A-Za-z_]+(?=\()|\bEND\b)/g;
type Tok = { t: string; c: string };
function tokens(line: string): Tok[] {
  return line.split(TOK).flatMap((p, i) => {
    if (!p) return [];
    let c = "";
    if (p.startsWith("#")) c = "text-black/35 italic";
    else if (p.startsWith('"')) c = "text-[#0f9d63]";
    else if (/^(from|import|for|in|return)$/.test(p)) c = "text-[#c2410c]";
    else if (p === "END") c = "text-[#7c3aed]";
    else if (i % 2 === 1) c = "text-[#2563eb]";
    return [{ t: p, c }];
  });
}
/* renders a line cut at `upto` characters, colours stay correct mid-token */
function Code({ toks, upto }: { toks: Tok[]; upto: number }) {
  const starts = toks.reduce<number[]>((acc, tk, i) => [...acc, i ? acc[i - 1] + toks[i - 1].t.length : 0], []);
  return (
    <>
      {toks.map((tk, i) => {
        const s = tk.t.slice(0, Math.max(0, upto - starts[i]));
        return s ? <span key={i} className={tk.c}>{s}</span> : null;
      })}
    </>
  );
}

const SRC = [
  "# simplified sketch of the ticket triage graph",
  "from langgraph.graph import StateGraph, END",
  "",
  'agents = ["router", "retriever", "analyst", "coder", "reviewer"]',
  "",
  "graph = StateGraph(Ticket)",
  "for name in agents:",
  "    graph.add_node(name, agent(name))",
  "",
  'graph.set_entry_point("router")',
  "for a, b in zip(agents, agents[1:]):",
  "    graph.add_edge(a, b)",
  'graph.add_edge("reviewer", END)',
  "",
  "app = graph.compile()",
];
const TOKS = SRC.map(tokens);
const FLAT = SRC.join("\n");
const LH = 22; // code line height in px

/* types the source in once, character by character */
function useTyped(reduce: boolean | null) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) return;
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const step = () => {
      i += 1;
      setN(i);
      if (i >= FLAT.length) return;
      const ch = FLAT[i - 1];
      const nx = FLAT[i];
      const wait = ch === "\n" ? (nx === "\n" ? 40 : 120) : ch === " " && nx === " " ? 6 : 12 + hash(i) * 26;
      t = setTimeout(step, wait);
    };
    t = setTimeout(step, 1100);
    return () => clearTimeout(t);
  }, [reduce]);
  const typed = reduce ? FLAT.length : n;
  const rows = FLAT.slice(0, typed).split("\n");
  return { row: rows.length - 1, col: rows[rows.length - 1].length, done: typed >= FLAT.length };
}

function Caret({ dark = false }: { dark?: boolean }) {
  return (
    <motion.span aria-hidden className={`ml-px inline-block h-[1.05em] w-[2px] translate-y-[0.18em] ${dark ? "bg-[#3ddc97]" : "bg-[var(--accent)]"}`}
      animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 1.05, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: "linear" }} />
  );
}

const TREE: { n: string; d: number; dir?: boolean; on?: boolean; m?: string }[] = [
  { n: "pipeline", d: 0, dir: true },
  { n: "graph.py", d: 1, on: true, m: "python" },
  { n: "agents", d: 1, dir: true },
  { n: "knowledge_graph", d: 1, dir: true },
  { n: "infra", d: 0, dir: true },
  { n: "main.tf", d: 1, m: "terraform" },
  { n: "deploy.yaml", d: 1, m: "kubernetes" },
  { n: "Dockerfile", d: 1, m: "docker" },
  { n: ".github", d: 0, dir: true },
  { n: "ci.yml", d: 1, m: "githubactions" },
];
const TABS = [{ n: "graph.py", m: "python", on: true }, { n: "main.tf", m: "terraform" }, { n: "deploy.yaml", m: "kubernetes" }];

/* ---------------- the terminal ---------------- */
type Line = { k: "in" | "out" | "ok" | "err"; t: string };
const JUMPS: Record<string, { id: string; say: string }> = {
  triage: { id: "pipeline", say: "opening the agent pipeline case study" },
  stack: { id: "stack", say: "opening the stack" },
  log: { id: "log", say: "opening git log" },
  certs: { id: "certs", say: "opening certifications" },
  tests: { id: "tests", say: "opening practice tests" },
  hire: { id: "hire", say: "opening ways to work together" },
};
const HELP: Line[] = [
  { k: "out", t: "commands:" },
  { k: "out", t: "  triage  five agent triage pipeline" },
  { k: "out", t: "  stack   what I ship with" },
  { k: "out", t: "  log     career as a git log" },
  { k: "out", t: `  certs   ${stats.credentials} credentials` },
  { k: "out", t: "  tests   practice test courses" },
  { k: "out", t: "  hire    mentorship and training" },
  { k: "out", t: "  whoami  who is this" },
  { k: "out", t: "  clear   clean the screen" },
];
const WHOAMI = "Yatharth Chauhan. AI engineer, founder of Yatri Cloud. AWS Community Builder.";
const PROMPT = "yatharth@dev ~ $";

function respond(cmd: string): Line[] {
  if (cmd === "help") return HELP;
  if (cmd === "whoami") return [{ k: "out", t: WHOAMI }];
  if (cmd === "github") return [{ k: "out", t: site.links.github }];
  if (cmd.startsWith("sudo")) return [{ k: "err", t: "nice try" }];
  if (JUMPS[cmd]) return [{ k: "ok", t: JUMPS[cmd].say }];
  return [{ k: "err", t: `command not found: ${cmd}. Try help` }];
}

function Terminal({ reduce }: { reduce: boolean | null }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [val, setVal] = useState("");
  const [auto, setAuto] = useState(true);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);

  const stopIntro = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setAuto(false);
  };

  /* first view: type whoami, then help */
  useEffect(() => {
    const q = timers.current;
    const at = (ms: number, f: () => void) => q.push(setTimeout(f, ms));
    if (reduce) {
      at(0, () => {
        setLines([{ k: "in", t: "whoami" }, { k: "out", t: WHOAMI }, { k: "in", t: "help" }, ...HELP]);
        setAuto(false);
      });
      return () => q.forEach(clearTimeout);
    }
    let t = 1500;
    for (const cmd of ["whoami", "help"]) {
      for (let i = 1; i <= cmd.length; i++) {
        const s = cmd.slice(0, i);
        at((t += 85 + hash(i + cmd.length) * 60), () => setVal(s));
      }
      at((t += 380), () => {
        setVal("");
        setLines((l) => [...l, { k: "in", t: cmd }, ...respond(cmd)]);
      });
      t += 650;
    }
    at(t, () => setAuto(false));
    return () => q.forEach(clearTimeout);
  }, [reduce]);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") return setLines([]);
    if (JUMPS[cmd]) setTimeout(() => document.getElementById(JUMPS[cmd].id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 450);
    setLines((l) => [...l, { k: "in" as const, t: cmd }, ...respond(cmd)].slice(-40));
  };

  return (
    <div className="flex h-full flex-col bg-[#0c0d0d] text-white" onClick={() => input.current?.focus()}>
      <div className="flex items-center gap-4 border-b border-white/[0.07] px-4 py-2 text-[11px] text-white/40">
        <span className="relative text-white/90">
          Terminal
          <span className="absolute -bottom-2 left-0 right-0 h-px bg-[#3ddc97]/70" />
        </span>
        <span>zsh</span>
        <span className="ml-auto hidden sm:inline">type a command, or tap one below</span>
      </div>
      <div ref={box} data-lenis-prevent className={`flex-1 overflow-y-auto px-4 py-3 text-[12px] leading-6 ${MONO}`}>
        {lines.map((l, i) => (
          <motion.p key={i} initial={reduce ? false : { opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: l.k === "in" ? 0 : Math.min(i, 12) * 0.012 }}
            className={l.k === "err" ? "text-[#ff8a8a]" : l.k === "ok" ? "text-[#3ddc97]" : l.k === "out" ? "whitespace-pre-wrap break-words text-white/60" : "text-white"}>
            {l.k === "in" && <span className="mr-2 text-[#3ddc97]">{PROMPT}</span>}
            {l.k === "ok" && "→ "}
            {l.t}
          </motion.p>
        ))}
        <form onSubmit={(e) => { e.preventDefault(); if (auto) stopIntro(); run(val); setVal(""); }} className="relative flex items-center">
          <label htmlFor="term" className="mr-2 whitespace-nowrap text-[#3ddc97]">{PROMPT}</label>
          <input id="term" ref={input} value={val} readOnly={auto} onFocus={() => { if (auto) { stopIntro(); setVal(""); } }}
            onChange={(e) => setVal(e.target.value)} autoComplete="off" spellCheck={false} aria-label="Terminal command"
            className="min-w-0 flex-1 bg-transparent text-white caret-[#3ddc97] outline-none" />
          {auto && <span aria-hidden className="pointer-events-none absolute left-0 top-0 flex h-6 items-center bg-[#0c0d0d] pr-1"><span className="mr-2 text-[#3ddc97]">{PROMPT}</span><span className="text-white">{val}</span><Caret dark /></span>}
        </form>
      </div>
      <div className="flex gap-1.5 overflow-x-auto border-t border-white/[0.07] px-3 py-2.5">
        {Object.keys(JUMPS).map((c) => (
          <button key={c} onClick={(e) => { e.stopPropagation(); stopIntro(); run(c); }}
            className={`shrink-0 rounded-md px-3 py-1.5 text-[12px] text-white/70 ring-1 ring-white/[0.1] transition-colors hover:bg-[#0f9d63] hover:text-white hover:ring-[#0f9d63] ${MONO}`}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- HERO: IDE ---------------- */
/* ---------------- hero: the IDE, then an exploded view of every layer under it ---------------- */
const WIDE = "(min-width: 1024px)";
const subscribeWide = (cb: () => void) => {
  const m = window.matchMedia(WIDE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
function useWide() {
  return useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => false);
}

type Typed = { row: number; col: number; done: boolean };

function IdeWindow({ reduce, typed: { row, col, done }, fill = false }: { reduce: boolean | null; typed: Typed; fill?: boolean }) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-[18px] bg-white shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_2px_6px_-2px_rgba(0,0,0,0.06),0_60px_120px_-60px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.08] ${fill ? "h-full" : ""}`}>
          {/* title bar */}
          <div className="relative flex h-10 items-center border-b border-black/[0.06] bg-gradient-to-b from-[#fafafa] to-[#f3f3f3] px-4">
            <div className="group flex gap-2">
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <span key={c} className="h-3 w-3 rounded-full shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.18)] transition-opacity group-hover:opacity-100 sm:opacity-90" style={{ background: c }} />
              ))}
            </div>
            <p className="pointer-events-none absolute inset-x-0 text-center text-[11.5px] text-black/40">
              pipeline <span className="text-black/25">/</span> <span className="text-black/65">graph.py</span>
            </p>
            <span className="ml-auto hidden items-center gap-1.5 text-[11px] text-black/40 sm:flex">
              <svg viewBox="0 0 16 16" className="h-3 w-3 text-[var(--accent)]" aria-hidden><path d="M5 3v6.5M5 9.5a2 2 0 1 0 0 3.5 2 2 0 0 0 0-3.5zm0 0c0-2 6-1.5 6-4.5m0 0a1.8 1.8 0 1 0 0-.1z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
              main
            </span>
          </div>

          <div className="grid min-h-0 flex-1 md:grid-cols-[210px_1fr]">
            {/* file tree */}
            <div className={`hidden border-r border-black/[0.06] bg-[#fbfbfb] py-3 text-[12px] md:block ${MONO}`}>
              <p className="px-4 pb-2 text-[10px] tracking-wide text-black/35">Explorer</p>
              {TREE.map((f, i) => (
                <motion.p key={f.n} initial={reduce ? false : { opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.04 }}
                  className={`relative flex items-center gap-2 py-[3px] pr-3 ${f.on ? "bg-black/[0.04] text-black" : "text-black/60"}`} style={{ paddingLeft: 16 + f.d * 14 }}>
                  {f.on && <span className="absolute inset-y-0 left-0 w-[2px] bg-[var(--accent)]" />}
                  {f.dir ? (
                    <svg viewBox="0 0 16 16" className="h-3 w-3 text-black/30" aria-hidden><path d="M1.5 3.5h5l1.5 1.5h6.5v8h-13z" fill="currentColor" /></svg>
                  ) : (
                    <Mark name={f.m ?? "python"} size={11} />
                  )}
                  {f.n}
                  {f.on && !done && <span className="ml-auto text-[10px] text-black/35">M</span>}
                </motion.p>
              ))}
            </div>

            <div className="grid min-w-0 lg:grid-cols-[1.15fr_1fr]">
              <div className="flex min-w-0 flex-col">
                {/* tabs */}
                <div className={`flex overflow-x-auto border-b border-black/[0.06] bg-[#fbfbfb] text-[11px] ${MONO}`}>
                  {TABS.map((t, i) => (
                    <span key={t.n} className={`relative flex shrink-0 items-center gap-1.5 border-r border-black/[0.05] px-3.5 py-2 ${t.on ? "bg-white text-black/80" : "text-black/40"}`}>
                      <Mark name={t.m} size={11} /> {t.n}
                      {t.on && (
                        <span className="absolute inset-x-0 bottom-[-1px] h-[2px] overflow-hidden">
                          <motion.span className="absolute inset-0 origin-left bg-[var(--accent)]" initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7, ease: EASE, delay: 0.8 + i * 0.1 }} />
                          {/* running sweep while the file is being written */}
                          <AnimatePresence>
                            {!done && (
                              <motion.span key="sweep" className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/90 to-transparent"
                                initial={{ x: "-100%" }} animate={{ x: "220%" }} exit={{ opacity: 0 }} transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }} />
                            )}
                          </AnimatePresence>
                        </span>
                      )}
                    </span>
                  ))}
                </div>
                {/* code */}
                <div className={`relative min-w-0 flex-1 overflow-x-auto py-4 text-[12px] ${MONO}`} style={{ lineHeight: `${LH}px` }}>
                  <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 top-4 border-y border-black/[0.03] bg-[var(--accent)]/[0.06]"
                    style={{ height: LH }} animate={{ y: row * LH }} transition={{ type: "spring", stiffness: 500, damping: 40 }} />
                  <pre className="sr-only">{FLAT}</pre>
                  <div aria-hidden className="relative">
                    {TOKS.map((tk, i) => (
                      <div key={i} className="flex whitespace-pre pr-4">
                        <span className={`w-10 shrink-0 select-none pr-3 text-right transition-colors duration-300 ${i === row ? "text-black/60" : i < row ? "text-black/25" : "text-transparent"}`}>{i + 1}</span>
                        <span>
                          <Code toks={tk} upto={i < row ? Infinity : i === row ? col : 0} />
                          {i === row && <Caret />}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* terminal */}
              <div className="h-[340px] min-w-0 lg:h-auto lg:min-h-[420px] [.h-full_&]:lg:min-h-0">
                <Terminal reduce={reduce} />
              </div>
            </div>
          </div>

          {/* status bar */}
          <div className={`flex items-center gap-4 border-t border-black/[0.06] bg-[#fafafa] px-4 py-1.5 text-[10.5px] text-black/45 ${MONO}`}>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-[2px] rounded-full bg-[var(--accent)]" />
              <span className="text-black/70">main</span>
            </span>
            <span className="hidden sm:inline">{done ? "saved" : "editing"}</span>
            <span className="ml-auto tabular-nums">Ln {row + 1}, Col {col + 1}</span>
            <span className="hidden sm:inline">UTF-8</span>
            <span className="hidden sm:inline">Python</span>
            <span className="hidden md:inline">Bengaluru, India</span>
          </div>
    </div>
  );
}

function HeroHead() {
  return (
    <div className="grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
      <h1 className="display text-[clamp(2.6rem,min(calc(6.2*var(--vw)),calc(9.92*var(--vh))),5.6rem)] leading-[0.95]">
        {["I build AI agents", <span key="b">and the cloud <span className="text-[var(--accent)]">they run on.</span></span>].map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.05em]">
            <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.1 + i * 0.1 }}>{line}</motion.span>
          </span>
        ))}
      </h1>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="md:pb-3">
        <p className="max-w-xs text-[14px] leading-relaxed text-[var(--muted)]">AI engineer on enterprise multi-agent systems. {stats.credentials} credentials. The terminal below works.</p>
        <div className="mt-5 flex items-center gap-2">
          {["claude", "langchain", "aws", "azure", "kubernetes", "terraform"].map((m) => (
            <span key={m} className="bubble grid h-9 w-9 place-items-center"><Mark name={m} size={16} /></span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* layer contents: one compact live band per layer, real tools only */
const PIPE = ["Router", "Retriever", "Analyst", "Coder", "Reviewer"];
function AgentsLayer() {
  return (
    <div className="relative flex flex-1 items-center justify-between">
      <span className="absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-black/15" />
      <motion.span className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_14px_var(--accent)]"
        animate={{ left: ["3%", "97%"] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }} />
      {PIPE.map((n, i) => (
        <motion.span key={n} className={`relative rounded-xl bg-white px-5 py-3 text-[17px] font-medium ring-1 ring-black/10 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.35)] ${MONO}`}
          animate={{ y: [0, -6, 0] }} transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.64, ease: "easeInOut" }}>
          {n}
        </motion.span>
      ))}
    </div>
  );
}
function Tile({ m, t, i }: { m: string; t: string; i: number }) {
  return (
    <motion.div className="flex flex-1 items-center gap-4 rounded-2xl bg-white px-5 py-4 ring-1 ring-black/10" animate={{ y: [0, -5, 0] }} transition={{ duration: 3.6, repeat: Infinity, delay: i * 0.45 }}>
      <Mark name={m} size={30} />
      <span className="text-[18px] font-medium">{t}</span>
    </motion.div>
  );
}
function DataLayer() {
  return <div className="flex flex-1 gap-4">{[["redis", "Redis"], ["neo4j", "Neo4j"], ["supabase", "Supabase"]].map(([m, t], i) => <Tile key={m} m={m} t={t} i={i} />)}</div>;
}
function CloudLayer() {
  return <div className="flex flex-1 gap-4">{[["aws", "AWS"], ["azure", "Azure"], ["gcp", "Google Cloud"]].map(([m, t], i) => <Tile key={m} m={m} t={t} i={i} />)}</div>;
}
function ShipLayer() {
  return (
    <div className="flex flex-1 items-center gap-6">
      <div className="flex gap-2">
        {["docker", "kubernetes", "terraform", "githubactions"].map((m) => <span key={m} className="grid h-14 w-14 place-items-center rounded-xl bg-white ring-1 ring-black/10"><Mark name={m} size={26} /></span>)}
      </div>
      <div className="grid flex-1 grid-cols-12 gap-2">
        {Array.from({ length: 24 }, (_, i) => (
          <motion.span key={i} className="aspect-square rounded-md bg-[var(--accent)]"
            animate={{ opacity: [0.12, 0.9, 0.12] }} transition={{ duration: 2.8, repeat: Infinity, delay: r2(hash(i) * 2.8) }} />
        ))}
      </div>
    </div>
  );
}

const PLATES = [
  { t: "Agents", Body: AgentsLayer },
  { t: "Data", Body: DataLayer },
  { t: "Cloud", Body: CloudLayer },
  { t: "Ship", Body: ShipLayer },
];
const GAP = 110; // depth between layers
const STEP = 175; // each layer slides forward so its band shows

function Plate({ i, ex, t, children }: { i: number; ex: MotionValue<number>; t: string; children: ReactNode }) {
  const z = useTransform(ex, [0, 1], [-(i + 1) * 2, -(i + 1) * GAP]);
  const y = useTransform(ex, [0, 1], [0, (i + 1) * STEP]);
  const opacity = useTransform(ex, [0, 0.12], [0, 1]);
  return (
    <motion.div style={{ z, y, opacity }} className="absolute inset-0 overflow-hidden rounded-[20px] bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.08]">
      <div className="dots absolute inset-0 opacity-70" />
      <div className="absolute inset-x-0 bottom-0 flex h-[190px] items-center gap-8 px-10">
        <p className="w-[170px] shrink-0">
          <span className={`block text-[14px] text-black/35 ${MONO}`}>0{i + 2}</span>
          <span className="block text-[40px] font-semibold leading-none tracking-[-0.04em]">{t}</span>
        </p>
        {children}
      </div>
    </motion.div>
  );
}

export function DevHero() {
  const reduce = useReducedMotion();
  const typed = useTyped(reduce);
  const wide = useWide();
  const ref = useRef<HTMLElement>(null);
  const p = useScrollProgress(ref, ["start start", "end end"]);
  const tilt = useTransform(p, [0.04, 0.36], [0, 1]);
  const ex = useTransform(p, [0.3, 0.8], [0, 1]);
  const rotateX = useTransform(tilt, [0, 1], [0, 56]);
  const rotateZ = useTransform(p, [0.04, 0.36, 1], [0, -30, -38]);
  const scale = useTransform(tilt, [0, 1], [0.92, 0.5]);
  const y = useTransform(() => 215 - tilt.get() * 215 - ex.get() * 150);
  const topZ = useTransform(ex, [0, 1], [0, 70]);
  const headO = useTransform(tilt, [0, 0.45], [1, 0]);
  const headY = useTransform(tilt, [0, 0.45], [0, -80]);
  const capO = useTransform(ex, [0.65, 1], [0, 1]);

  if (!wide || reduce) {
    return (
      <section id="top" ref={ref} className="sheet relative mx-2 mt-2 overflow-hidden md:mx-3">
        <div className="dots pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-60 [mask-image:linear-gradient(black,transparent)]" />
        <div className="relative mx-auto max-w-[1240px] px-4 pb-10 pt-32 md:px-10 md:pt-36">
          <HeroHead />
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.3 }} className="mt-12">
            <IdeWindow reduce={reduce} typed={typed} />
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="top" ref={ref} className="relative h-[calc(200*var(--svh))]">
      <div className="sheet sticky top-2 mx-2 mt-2 h-[calc(100*var(--svh)-16px)] overflow-hidden md:mx-3">
        <div className="dots pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent)]" />
        <motion.div style={{ opacity: headO, y: headY }} className="relative z-10 mx-auto max-w-[1240px] px-10 pt-28">
          <HeroHead />
        </motion.div>

        <div className="absolute inset-0 flex items-center justify-center [perspective:2400px]">
          <motion.div style={{ rotateX, rotateZ, scale, y }} className="relative h-[540px] w-[min(1180px,calc(100%-80px))] [transform-style:preserve-3d]">
            {PLATES.map((pl, i) => (
              <Plate key={pl.t} i={i} ex={ex} t={pl.t}><pl.Body /></Plate>
            )).reverse()}
            <motion.div style={{ z: topZ }} className="absolute inset-0">
              <IdeWindow reduce={reduce} typed={typed} fill />
            </motion.div>
          </motion.div>
        </div>

        <motion.div style={{ opacity: capO }} className="pointer-events-none absolute bottom-10 left-12 z-10 max-w-[30ch]">
          <p className="display text-[clamp(1.6rem,min(calc(2.4*var(--vw)),calc(3.84*var(--vh))),2.4rem)] leading-[1.05]">From the editor to the cluster.</p>
          <p className="mt-2 text-[14px] text-[var(--muted)]">Interface, agents, data, cloud and shipping. I work on all five.</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- agent pipeline: graph lit by scroll ---------------- */
const W = 760;
const HH = 470;
const NODES = [
  { id: "ticket", label: "Ticket", x: 60, y: 235, kind: "io" },
  { id: "router", label: "Router", x: 185, y: 110 },
  { id: "retriever", label: "Retriever", x: 310, y: 330 },
  { id: "analyst", label: "Analyst", x: 435, y: 110 },
  { id: "coder", label: "Coder", x: 560, y: 330 },
  { id: "reviewer", label: "Reviewer", x: 690, y: 110 },
  { id: "patch", label: "Fix ready", x: 690, y: 380, kind: "io" },
];
const KG = [
  [140, 430], [200, 400], [230, 450], [170, 380], [110, 400], [260, 420],
] as const;
const STEPS = [
  { t: "A ticket comes in", b: "Triage by hand took about 45 minutes per ticket." },
  { t: "Router", b: "Reads the ticket and picks the path." },
  { t: "Retriever", b: "Pulls the right code from a code knowledge graph." },
  { t: "Analyst", b: "Narrows down the likely root cause." },
  { t: "Coder", b: "Drafts a fix." },
  { t: "Reviewer", b: "Checks the fix before a person sees it." },
  { t: "Under 3 minutes", b: "Same ticket, start to suggested fix." },
];
const edge = (a: (typeof NODES)[number], b: (typeof NODES)[number]) => {
  const mx = (a.x + b.x) / 2;
  return `M${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
};

export function Aava() {
  /* plays itself once it is on screen (about 1.6s a step), then holds on the result;
     no scroll pinning, so nobody has to scroll through it. The step bar is clickable. */
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || step >= STEPS.length - 1) return;
    /* reduced motion: jump straight to the result */
    const id = setTimeout(() => setStep((v) => (reduce ? STEPS.length - 1 : v + 1)), reduce ? 0 : 1600);
    return () => clearTimeout(id);
  }, [seen, step, reduce]);
  const s = STEPS[step];
  const done = step === STEPS.length - 1;

  return (
    <section id="pipeline" ref={ref} className="relative py-20 md:py-28">
      <div className="flex items-center">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-6 px-4 md:grid-cols-[320px_1fr] md:gap-12 md:px-10">
          <div className="order-2 md:order-1">
            <h2 className="display text-[clamp(1.7rem,min(calc(3*var(--vw)),calc(4.8*var(--vh))),2.6rem)]">The ticket-to-code agent pipeline I work on</h2>
            <div className="relative mt-6 min-h-[150px] md:mt-10">
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: EASE }}>
                  <p className={`text-[12px] text-[var(--accent)] ${MONO}`}>{String(step).padStart(2, "0")} / 06</p>
                  <p className={`mt-2 font-semibold tracking-tight ${done ? "display text-[clamp(2.4rem,min(calc(4*var(--vw)),calc(6.4*var(--vh))),3.6rem)] text-[var(--accent)]" : "text-[26px]"}`}>{s.t}</p>
                  <p className="mt-2 max-w-[280px] text-[14px] leading-relaxed text-[var(--muted)]">{s.b}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            {/* time bars */}
            <div className="mt-4 space-y-2">
              {[{ l: "By hand", v: 45, t: "~45 min" }, { l: "Agents", v: 3, t: "<3 min" }].map((b, i) => (
                <div key={b.l} className="grid grid-cols-[60px_1fr_56px] items-center gap-3 text-[11px]">
                  <span className="text-[var(--muted)]">{b.l}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-black/[0.06]">
                    <motion.span className={`block h-full origin-left rounded-full ${i ? "bg-[var(--accent)]" : "bg-black/30"}`} style={{ width: `${r2((b.v / 45) * 100)}%` }}
                      animate={{ scaleX: i === 0 || done ? 1 : 0 }} transition={{ duration: 0.8, ease: EASE }} />
                  </span>
                  <span className={`text-right ${MONO}`}>{i === 0 || done ? b.t : "..."}</span>
                </div>
              ))}
            </div>
          </div>

          {/* graph */}
          <div className="order-1 md:order-2">
            <div className="relative mx-auto w-full max-w-[780px] rounded-[28px] bg-white p-3 ring-1 ring-black/[0.06] md:p-6">
              <div className="dots absolute inset-0 rounded-[28px] opacity-50" />
              <div className="relative aspect-[760/470] w-full">
                <svg viewBox={`0 0 ${W} ${HH}`} className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
                  {/* knowledge graph cluster */}
                  {KG.map(([x, y], i) => KG.slice(i + 1, i + 3).map(([x2, y2], j) => (
                    <motion.line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="var(--accent)" strokeWidth="1" animate={{ opacity: step >= 2 ? 0.5 : 0.12 }} />
                  )))}
                  <motion.path d={`M200 400 C 240 380, 280 360, ${NODES[2].x} ${NODES[2].y}`} stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 4" animate={{ opacity: step >= 2 ? 1 : 0.15 }} />
                  {KG.map(([x, y], i) => (
                    <motion.circle key={i} cx={x} cy={y} r={i === 1 ? 7 : 4.5} fill="var(--accent)" animate={{ opacity: step >= 2 ? 1 : 0.2, scale: step === 2 ? [1, 1.4, 1] : 1 }} transition={{ duration: 0.8, delay: i * 0.05 }} />
                  ))}
                  {/* pipeline edges */}
                  {NODES.slice(0, -1).map((n, i) => (
                    <g key={n.id}>
                      <path d={edge(n, NODES[i + 1])} stroke="rgba(0,0,0,0.1)" strokeWidth="2" />
                      <motion.path d={edge(n, NODES[i + 1])} stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round"
                        initial={{ pathLength: 0 }} animate={{ pathLength: step > i ? 1 : 0 }} transition={{ duration: 0.6, ease: EASE }} />
                    </g>
                  ))}
                </svg>
                {/* travelling pulse */}
                <motion.span className="absolute z-[5] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/15 ring-1 ring-[var(--accent)]/30"
                  animate={{ left: `${r2((NODES[step].x / W) * 100)}%`, top: `${r2((NODES[step].y / HH) * 100)}%` }} transition={{ type: "spring", stiffness: 90, damping: 16 }} />
                {/* nodes */}
                {NODES.map((n, i) => {
                  const on = step >= i;
                  return (
                    <div key={n.id} className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${r2((n.x / W) * 100)}%`, top: `${r2((n.y / HH) * 100)}%` }}>
                      <motion.div animate={{ scale: step === i ? 1.08 : 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[10px] font-medium transition-colors duration-500 sm:px-3.5 sm:py-2 sm:text-[12px] ${
                          on ? (n.kind ? "bg-[#0b0b0b] text-white" : "bg-[var(--accent)] text-white shadow-[0_10px_24px_-10px_rgba(15,157,99,0.7)]") : "bg-white text-black/40 ring-1 ring-black/10"
                        }`}>
                        {!n.kind && <span className={`${MONO} opacity-70`}>{i}</span>}
                        {n.label}
                      </motion.div>
                    </div>
                  );
                })}
                <p className={`absolute text-[9px] text-[var(--accent)] sm:text-[11px] ${MONO}`} style={{ left: "10%", top: "97%" }}>code knowledge graph</p>
                <p className={`absolute right-0 top-0 hidden text-[11px] text-black/40 sm:block ${MONO}`}>LangGraph</p>
              </div>
            </div>
            <div className="mx-auto mt-4 flex max-w-[780px] gap-1.5">
              {STEPS.map((x, i) => (
                <button key={i} type="button" onClick={() => setStep(i)} aria-label={`Step ${i}: ${x.t}`}
                  className="group/step flex h-4 flex-1 items-center">
                  <span className={`h-1 w-full rounded-full transition-colors duration-500 group-hover/step:h-1.5 ${i <= step ? "bg-[var(--accent)]" : "bg-black/10"}`} />
                </button>
              ))}
              <button type="button" onClick={() => setStep(0)} className={`ml-2 shrink-0 text-[11px] text-[var(--muted)] underline underline-offset-4 ${MONO}`}>replay</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- STACK: layered architecture that draws itself ---------------- */
const LAYERS = [
  { t: "Interface", m: ["nextjs", "react", "typescript", "tailwind", "reactnative", "figma"] },
  { t: "Agents", m: ["claude", "openai", "gemini", "langgraph", "crewai", "python", "fastapi"] },
  { t: "Data", m: ["postgresql", "redis", "neo4j", "supabase", "mongodb", "qdrant", "kafka"] },
  { t: "Cloud", m: ["aws", "azure", "gcp", "oracle", "cloudflare", "vercel"] },
  { t: "Ship", m: ["kubernetes", "helm", "docker", "terraform", "argocd", "githubactions", "prometheus", "grafana"] },
];

export function Stack() {
  return (
    <section id="stack" className="sheet relative mx-2 overflow-hidden px-4 py-24 md:mx-3 md:px-10">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2>What I ship with</H2>
          <p className={`text-[12px] text-[var(--muted)] ${MONO}`}>request flows left to right</p>
        </div>
        <div className="relative mt-14">
          {/* connectors, desktop */}
          <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" fill="none" aria-hidden>
            {[0, 1, 2, 3].map((i) => {
              const x1 = 100 + i * 200 + 72;
              const x2 = 100 + (i + 1) * 200 - 72;
              return [90, 150, 210].map((y, j) => (
                <motion.path key={`${i}-${j}`} d={`M${x1} 150 C ${x1 + 30} 150, ${x2 - 30} ${y}, ${x2} ${y}`} stroke="var(--accent)" strokeWidth="1.2" vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 0.6 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, delay: 0.3 + i * 0.25 + j * 0.05, ease: EASE }} />
              ));
            })}
          </svg>
          <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-10">
            {LAYERS.map((l, i) => (
              <In key={l.t} delay={i * 0.12} className={i === 4 ? "col-span-2 sm:col-span-1" : ""}>
                <div className="rounded-[22px] bg-[var(--soft)] p-3 ring-1 ring-black/[0.05]">
                  <p className={`mb-3 flex items-center justify-between px-1 text-[11px] text-[var(--muted)] ${MONO}`}><span>{l.t}</span><span>0{i + 1}</span></p>
                  <div className={`grid gap-1.5 ${i === 4 ? "grid-cols-2 md:grid-cols-1" : ""}`}>
                    {l.m.map((m) => (
                      <div key={m} className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 text-[12.5px] font-medium shadow-[0_8px_20px_-14px_rgba(0,0,0,0.3)]">
                        <Mark name={m} size={16} /> {LABELS[m] ?? m}
                      </div>
                    ))}
                  </div>
                </div>
              </In>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- AI TOOLS: the AI stack, row by row ----------------
   Models, coding agents, image, video and voice, research and automation.
   Pick a category (or let it cycle) and its tools spring in as tiles. Real marks from simple-icons,
   LobeHub icons (MIT) and the official sites for Higgsfield and Google Flow. */
const AI_ROWS: { t: string; m: string[] }[] = [
  { t: "Models", m: ["claude", "openai", "gemini", "grok", "deepseek", "mistral", "qwen", "meta", "perplexity"] },
  { t: "Coding agents", m: ["claudecode", "codex", "cursor", "copilot", "antigravity", "windsurf", "kiro", "v0", "lovable", "replit"] },
  { t: "Image, video and voice", m: ["higgsfield", "flow", "midjourney", "nanobanana", "kling", "runway", "sora", "krea", "ideogram", "elevenlabs", "suno"] },
  { t: "Research and automation", m: ["notebooklm", "aistudio", "huggingface", "ollama", "openrouter", "n8n", "dify", "comfyui", "manus"] },
];

const AI_NOTE: Record<string, string> = {
  "Models": "The LLMs behind my agents and products.",
  "Coding agents": "What I build and ship code with, every day.",
  "Image, video and voice": "Visuals, video and audio for content and clients.",
  "Research and automation": "Reading, testing models and wiring up workflows.",
};
const AI_MS = 3600;

export function AiStack() {
  const ref = useRef<HTMLElement>(null);
  const [cat, setCat] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held) return;
    const id = setInterval(() => setCat((v) => (v + 1) % AI_ROWS.length), AI_MS);
    return () => clearInterval(id);
  }, [held]);
  const row = AI_ROWS[cat];
  return (
    <section ref={ref} className="mx-auto max-w-[1180px] px-4 py-24 md:px-10">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <H2>The AI I work with</H2>
        <p className="max-w-sm text-[14px] leading-relaxed text-[var(--muted)]">Models, coding agents and creative tools I use every week, for client work and my own products.</p>
      </div>
      <div className="grid gap-3 lg:grid-cols-[300px_1fr]">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
          {AI_ROWS.map((r, i) => {
            const on = i === cat;
            return (
              <button key={r.t} type="button" onClick={() => { setCat(i); setHeld(true); }} aria-pressed={on}
                className={`relative shrink-0 overflow-hidden rounded-[18px] px-5 py-4 text-left transition-colors duration-500 lg:w-full ${on ? "bg-[#0b0b0b] text-white" : "bg-white ring-1 ring-black/[0.06] hover:bg-[var(--soft)]"}`}>
                <span className="flex items-baseline justify-between gap-6">
                  <span className="whitespace-nowrap text-[16px] font-semibold tracking-tight">{r.t}</span>
                  <span className={`text-[12px] tabular-nums ${on ? "text-white/60" : "text-[var(--muted)]"} ${MONO}`}>{String(r.m.length).padStart(2, "0")}</span>
                </span>
                {on && !held && (
                  <motion.span key={`bar-${cat}`} className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[var(--accent)]"
                    initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: AI_MS / 1000, ease: "linear" }} />
                )}
              </button>
            );
          })}
          <p className={`hidden px-1 pt-3 text-[12px] text-[var(--muted)] lg:block ${MONO}`}>{AI_ROWS.reduce((n, r) => n + r.m.length, 0)} tools in total</p>
        </div>
        <div className="sheet dots relative min-h-[360px] overflow-hidden p-5 md:p-7">
          <AnimatePresence mode="wait">
            <motion.div key={row.t} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <p className="text-[14px] text-[var(--muted)]">{AI_NOTE[row.t]}</p>
              <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4 xl:grid-cols-5">
                {row.m.map((m, k) => (
                  <motion.div key={m} className="mark-host flex flex-col items-center gap-3 rounded-[18px] bg-white px-2 py-5 text-center shadow-[0_10px_24px_-18px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.05]"
                    initial={{ opacity: 0, y: 18, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: k * 0.04 }} whileHover={{ y: -4 }}>
                    <Mark name={m} size={34} />
                    <span className="text-[12.5px] font-medium leading-tight">{LABELS[m] ?? m}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------------- MOBILE: iOS and Android apps ----------------
   Two shipped apps, from his portfolio notes (webxela-codebase/portfolio/upwork). */
const MOBILE_STACK = ["reactnative", "expo", "flutter", "swift", "kotlin", "firebase", "supabase", "xcode", "androidstudio"];
const APPS = [
  { name: "FetchTails", what: "Pet care app: vet consults, boarding, daycare and grooming bookings, with push notifications.",
    role: "Lead full-stack and mobile architect", stack: ["React Native", "Expo", "Next.js", "PostgreSQL"], store: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.wx.petapp", img: "/img/app-fetchtails.png" },
  { name: "Shree Siddhivinayak Classes", what: "Learning app for iOS and Android: courses, PDFs, practice tests and score tracking, with single-use signup codes so paid content isn't shared.",
    role: "Mobile developer", stack: ["React Native", "Supabase", "iOS", "Android"], store: "iOS and Android", href: "", img: "/img/app-sriddhivinayak.png" },
];

export function MobileApps() {
  return (
    <section id="mobile" className="sheet relative mx-2 overflow-hidden px-4 py-24 md:mx-3 md:px-10">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-5 flex items-center gap-2">
              {["apple", "android"].map((m) => (
                <span key={m} className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--soft)] ring-1 ring-black/[0.05]"><Mark name={m} size={22} /></span>
              ))}
            </div>
            <H2>Mobile apps for iOS and Android</H2>
          </div>
          <div className="flex max-w-md flex-wrap gap-1.5">
            {MOBILE_STACK.map((m) => (
              <span key={m} className="inline-flex items-center gap-2 rounded-full bg-[var(--soft)] px-3 py-1.5 text-[12.5px] font-medium"><Mark name={m} size={14} /> {LABELS[m] ?? m}</span>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-3 md:grid-cols-2">
          {APPS.map((a, i) => {
            const body = (
              <>
                <div className="relative aspect-[1.66] overflow-hidden rounded-[18px] bg-[#dcf7c4]">
                  <Image src={a.img} alt={`${a.name} app screens`} fill sizes="(min-width: 768px) 560px, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="flex items-start justify-between gap-4 px-2 pb-1 pt-5">
                  <div>
                    <p className="text-[20px] font-semibold tracking-tight">{a.name}</p>
                    <p className="mt-1 text-[12px] text-[var(--muted)]">{a.role} · {a.store}</p>
                  </div>
                  {a.href && <span className={`shrink-0 rounded-full bg-[#0b0b0b] px-3 py-1.5 text-[12px] text-white ${MONO}`}>open ↗</span>}
                </div>
                <p className="px-2 text-[14px] leading-relaxed text-black/70">{a.what}</p>
                <p className={`mt-3 px-2 text-[11.5px] text-[var(--muted)] ${MONO}`}>{a.stack.join(" · ")}</p>
              </>
            );
            return (
              <In key={a.name} delay={i * 0.08}>
                {a.href
                  ? <a href={a.href} target="_blank" rel="noreferrer" className="group block h-full rounded-[24px] bg-white p-3 pb-6 ring-1 ring-black/[0.06] transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)]">{body}</a>
                  : <div className="group h-full rounded-[24px] bg-white p-3 pb-6 ring-1 ring-black/[0.06]">{body}</div>}
              </In>
            );
          })}
        </div>
        {/* app films from UImitra: Saarthi walkthrough and the SSV launch film */}
        <div className="mt-14">
          <p className="mb-4 text-[14px] text-[var(--muted)]">Apps on film</p>
          <AppFilms />
        </div>
      </div>
    </section>
  );
}

/* ---------------- GIT LOG + decorative heatmap ---------------- */
const COMMITS = [
  { lane: 0, msg: "AI engineer, enterprise multi-agent systems", meta: "2025 to now · Bengaluru", tag: "HEAD -> main" },
  { lane: 1, msg: "Founded Yatri Cloud, cloud certification platform", meta: "founder", tag: "yatri-cloud" },
  { lane: 1, msg: "Founded UImitra, design and growth studio", meta: "founder", tag: "ui-mitra" },
  { lane: 1, msg: "Founded Webxela, engineering company", meta: "founder", tag: "webxela" },
  { lane: 0, msg: "Software engineer at Webxela", meta: "2024 to 2025" },
  { lane: 0, msg: "B.Tech, Computer Engineering, CHARUSAT", meta: "2024" },
];

function Heatmap() {
  return (
    <div aria-hidden className="grid grid-flow-col grid-rows-7 gap-[3px] overflow-hidden">
      {Array.from({ length: 7 * 40 }).map((_, i) => {
        const v = hash(i);
        const o = v > 0.82 ? 1 : v > 0.6 ? 0.6 : v > 0.38 ? 0.3 : 0.08;
        return <span key={i} className="aspect-square w-full rounded-[3px] bg-[var(--accent)]" style={{ opacity: o }} />;
      })}
    </div>
  );
}

export function GitLog() {
  return (
    <section id="log" className="mx-auto max-w-[1180px] px-4 py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <H2>Career, as a git log</H2>
        <a href={site.links.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-medium ring-1 ring-black/[0.08] transition-transform hover:-translate-y-0.5">
          <Mark name="github" size={16} /> YatharthChauhan2362
        </a>
      </div>
      <div className="overflow-hidden rounded-[24px] bg-white ring-1 ring-black/[0.06]">
        <div className="border-b border-black/[0.06] p-5">
          <Heatmap />
          <p className={`mt-3 text-[10px] text-black/35 ${MONO}`}>decorative pattern, not real activity</p>
        </div>
        <div className={`px-3 py-4 text-[12.5px] md:px-5 ${MONO}`}>
          <p className="px-2 pb-3 text-black/40">$ git log --graph --oneline</p>
          {COMMITS.map((c, i) => (
            <In key={c.msg} delay={i * 0.06} y={10}>
              <div className="group grid grid-cols-[36px_1fr] items-stretch rounded-xl px-2 transition-colors hover:bg-[var(--soft)] md:grid-cols-[36px_74px_1fr_auto]">
                {/* graph lanes */}
                <div className="relative">
                  <span className="absolute bottom-0 left-[8px] top-0 w-px bg-black/15" />
                  {c.lane === 1 && <span className="absolute bottom-0 left-[24px] top-0 w-px bg-[var(--accent)]/40" />}
                  <span className={`absolute top-1/2 h-[9px] w-[9px] -translate-y-1/2 rounded-full ${c.lane ? "left-[20px] bg-[var(--accent)]" : "left-[4px] bg-[#0b0b0b]"}`} />
                </div>
                <span className="hidden py-3 text-[#c2410c] md:block">{hex(i)}</span>
                <span className="py-3 font-[family-name:var(--font-display)] text-[14px] font-medium">
                  {c.tag && <span className={`mr-2 rounded px-1.5 py-0.5 text-[10.5px] ${MONO} ${c.lane ? "bg-[var(--accent)]/10 text-[var(--accent)]" : "bg-[#0b0b0b] text-white"}`}>{c.tag}</span>}
                  {c.msg}
                </span>
                <span className="col-start-2 -mt-2 pb-3 text-[11px] text-[var(--muted)] md:col-start-auto md:mt-0 md:self-center md:pb-0">{c.meta}</span>
              </div>
            </In>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CERTS: waffle of 70 + named wall ---------------- */
const NAMED = [
  { m: "claude", t: "Claude Certified Architect", s: "Professional" },
  { m: "aws", t: "Generative AI Developer", s: "AWS Professional" },
  { m: "sap", t: "Joule Studio Developer", s: "SAP Certified" },
  { m: "azure", t: "AZ-305", s: "Solutions Architect Expert" },
  { m: "azuredevops", t: "AZ-400", s: "DevOps Engineer Expert" },
  { m: "microsoft", t: "SC-100", s: "Cybersecurity Architect" },
  { m: "github", t: "Agentic AI Developer", s: "GitHub" },
  { m: "redis", t: "Redis Cloud Operator", s: "Redis" },
  { m: "neo4j", t: "Neo4j Certified", s: "Professional" },
  { m: "azure", t: "AI-102", s: "Azure AI Engineer" },
];

export function Certs() {
  return (
    <section id="certs" className="sheet mx-2 overflow-hidden px-4 py-24 md:mx-3 md:px-10">
      <div className="mx-auto grid max-w-[1180px] gap-14 md:grid-cols-[1fr_1.15fr] md:items-center">
        <div>
          <H2>{stats.credentials} credentials, one square each</H2>
          <div className="mt-10 grid max-w-[420px] grid-cols-10 gap-1.5">
            {Array.from({ length: stats.credentials }).map((_, i) => (
              <motion.span key={i} className={`aspect-square rounded-[5px] ${i < stats.microsoftCerts ? "bg-[#00a4ef]" : i < stats.microsoftCerts + stats.claudeCerts ? "bg-[#d97757]" : "bg-black/[0.12]"}`}
                initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.012, duration: 0.3 }} />
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[12px]">
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-[3px] bg-[#00a4ef]" /> {stats.microsoftCerts} Azure</span>
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-[3px] bg-[#d97757]" /> {stats.claudeCerts} Claude</span>
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-[3px] bg-black/[0.12]" /> {stats.credentials - stats.microsoftCerts - stats.claudeCerts} more</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {NAMED.map((c, i) => (
            <In key={c.t} delay={(i % 2) * 0.06 + Math.floor(i / 2) * 0.05}>
              <div className="group flex h-full items-center gap-3 rounded-2xl bg-[var(--soft)] p-3 transition-colors hover:bg-white hover:ring-1 hover:ring-black/[0.08] sm:p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white shadow-sm transition-transform duration-500 group-hover:-rotate-6"><Mark name={c.m} size={22} /></span>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold leading-tight">{c.t}</p>
                  <p className="mt-0.5 truncate text-[11px] text-[var(--muted)]">{c.s}</p>
                </div>
              </div>
            </In>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PRACTICE TESTS: test runner ---------------- */
const TESTS = [
  { code: "SAA-C03", m: "aws", name: "Solutions Architect Associate", q: 390 },
  { code: "AIF-C01", m: "aws", name: "AI Practitioner", q: 390 },
  { code: "CLF-C02", m: "aws", name: "Cloud Practitioner", q: 390 },
  { code: "AIP-C01", m: "aws", name: "Generative AI Developer Professional", q: 450 },
  { code: "CCA-F", m: "claude", name: "Claude Certified Architect", q: 360 },
];
const TOTAL = TESTS.reduce((a, t) => a + t.q, 0);

export function Tests() {
  return (
    <section id="tests" className="mx-auto max-w-[1180px] px-4 py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <H2>{TOTAL.toLocaleString("en-US")} practice questions, coming to Udemy</H2>
        <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-medium ring-1 ring-black/[0.08]"><Mark name="udemy" size={16} /> Ready to upload</span>
      </div>
      <div className={`overflow-hidden rounded-[24px] bg-[#0b0b0b] p-5 text-[12.5px] text-white md:p-8 ${MONO}`}>
        <p className="text-white/45">$ npm run practice-tests</p>
        <div className="mt-5 space-y-3">
          {TESTS.map((t, i) => (
            <In key={t.code} delay={i * 0.12} y={6}>
              <div className="grid grid-cols-[18px_76px_1fr] items-center gap-x-3 gap-y-1.5 md:grid-cols-[18px_86px_1fr_220px_80px]">
                <span className="text-[#3ddc97]">✓</span>
                <span className="font-semibold">{t.code}</span>
                <span className="flex min-w-0 items-center gap-2 text-white/60"><span className="shrink-0 rounded bg-white p-0.5"><Mark name={t.m} size={12} /></span><span className="truncate">{t.name}</span></span>
                <span className="col-span-2 col-start-2 h-1.5 overflow-hidden rounded-full bg-white/10 md:col-span-1 md:col-start-auto">
                  <motion.span className="block h-full origin-left rounded-full bg-[#3ddc97]" style={{ width: `${r2((t.q / 450) * 100)}%` }}
                    initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease: EASE }} />
                </span>
                <span className="col-start-3 text-right text-white/70 md:col-start-auto">{t.q} q</span>
              </div>
            </In>
          ))}
        </div>
        <p className="mt-6 border-t border-white/10 pt-4 text-white/60">
          <span className="text-[#3ddc97]">5 passed</span> · {TOTAL.toLocaleString("en-US")} questions · status: <span className="text-white">coming to Udemy</span>
        </p>
      </div>
    </section>
  );
}

/* ---------------- HIRE: teams + engineers ---------------- */
const MENTOR = [
  { n: "Cloud roadmap", p: "₹299", b: "A written plan for your first cloud role." },
  { n: "Career call", p: "₹499", b: "30 minutes, one on one." },
  { n: "Interview prep", p: "₹1,999", b: "Mock cloud and DevOps rounds with feedback." },
];

export function Hire() {
  return (
    <section id="hire" className="mx-auto max-w-[1180px] px-4 pb-28">
      <H2 className="mb-12">Two ways to work together</H2>
      <div className="grid gap-2 md:grid-cols-2">
        {/* teams */}
        <In>
          <div className="flex h-full flex-col rounded-[28px] bg-white p-7 ring-1 ring-black/[0.06]">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-medium">For teams</p>
              <Mark name="aws" size={28} />
            </div>
            <p className="display mt-10 text-[clamp(2rem,min(calc(3.4*var(--vw)),calc(5.44*var(--vh))),2.8rem)]">AWS Cloud Practitioner, in 6 days</p>
            <p className="mt-3 text-[13px] text-[var(--muted)]">Corporate training in Bengaluru or online.</p>
            <div className="mt-8 grid grid-cols-6 gap-1.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div key={i} className="flex aspect-[3/4] flex-col justify-between rounded-xl bg-[var(--accent)] p-2 text-white"
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1 - i * 0.08, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.08, ease: EASE, duration: 0.6 }}>
                  <span className={`text-[9px] opacity-80 ${MONO}`}>day</span>
                  <span className="display text-[24px]">{i + 1}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-auto pt-8" />
            <a href={site.links.book} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-full bg-[#0b0b0b] py-3 pl-5 pr-2 text-[13px] font-medium text-white">
              Plan a batch
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent)]">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </span>
            </a>
          </div>
        </In>
        {/* engineers */}
        <In delay={0.08}>
          <div className="flex h-full flex-col rounded-[28px] bg-[var(--soft)] p-7 ring-1 ring-black/[0.04]">
            <p className="text-[13px] font-medium">For engineers</p>
            <div className="mt-6 flex-1 divide-y divide-black/[0.07]">
              {MENTOR.map((m) => (
                <a key={m.n} href={site.links.book} target="_blank" rel="noreferrer" className="group flex items-center gap-4 py-5">
                  <div className="flex-1">
                    <p className="text-[19px] font-semibold tracking-tight transition-colors group-hover:text-[var(--accent)]">{m.n}</p>
                    <p className="mt-1 text-[12.5px] text-[var(--muted)]">{m.b}</p>
                  </div>
                  <span className="display text-[28px]">{m.p}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white ring-1 ring-black/10 transition-all duration-300 group-hover:-rotate-45 group-hover:bg-[var(--accent)] group-hover:text-white">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                  </span>
                </a>
              ))}
            </div>
            <p className={`mt-4 text-[11px] text-[var(--muted)] ${MONO}`}>booked on Topmate</p>
          </div>
        </In>
      </div>
    </section>
  );
}

/* ---------------- CLOSING: one command ---------------- */
export function DevClosing() {
  return (
    <section className="sheet relative mx-2 mb-2 overflow-hidden md:mx-3">
      <div className="dots absolute inset-0 opacity-50 [mask-image:radial-gradient(closest-side,black,transparent)]" />
      <div className="relative px-5 py-28 text-center md:py-40">
        <In>
          <p className={`text-[clamp(1.6rem,min(calc(5.4*var(--vw)),calc(8.64*var(--vh))),4.6rem)] font-semibold tracking-tight ${MONO}`}>
            <span className="text-[var(--accent)]">$</span> hire yatharth
            <motion.span className="ml-1 inline-block h-[0.9em] w-[0.5em] translate-y-[0.12em] bg-[var(--accent)]" animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }} />
          </p>
        </In>
        <p className="mx-auto mt-6 max-w-sm text-[14px] text-[var(--muted)]">Need an AI or cloud engineer, or training for your team? Press enter.</p>
        <a href={site.links.book} target="_blank" rel="noreferrer" className={`mt-10 inline-flex items-center gap-3 rounded-xl bg-[#0b0b0b] px-6 py-4 text-[14px] text-white transition-transform hover:-translate-y-0.5 ${MONO}`}>
          <span className="rounded bg-white/15 px-2 py-0.5 text-[11px]">enter</span> Book a call
        </a>
      </div>
    </section>
  );
}
