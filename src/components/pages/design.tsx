"use client";

/*
  /design. Playful designer feel.
  Hero is a pannable Figma-style canvas with live cursors. Then a statement, a drag gallery,
  sticky service cards, prototype-linked process frames, draggable tool bubbles, and a sticky-note close.
*/

import Image from "next/image";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EASE, localPoint, useScrollProgress } from "@/components/motion";
import { Mark } from "@/components/Logo";
import { Arrow, Button, FAQ, In } from "@/components/sections";
import { site, work } from "@/lib/site";

const H2 = "display text-[clamp(2.2rem,min(calc(4.4*var(--vw)),calc(7.04*var(--vh))),3.8rem)]";

/* ---------- canvas bits ---------- */
function Pointer({ name, color, light = false }: { name: string; color: string; light?: boolean }) {
  return (
    <span className="pointer-events-none relative block h-[22px] w-[18px]">
      <svg width="18" height="22" viewBox="0 0 18 22" aria-hidden className="absolute left-0 top-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
        <path d="M2 1.5v16.2l4.3-4.1 2.9 6.6 2.6-1.1-2.9-6.5h6.1L2 1.5Z" fill={color} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <span className={`absolute left-[12px] top-[17px] whitespace-nowrap rounded-[6px] rounded-tl-[2px] px-2 py-[3px] text-[11px] font-medium leading-none shadow-[0_1px_3px_rgba(0,0,0,0.2)] ${light ? "text-[#0b0b0b]" : "text-white"}`} style={{ background: color }}>{name}</span>
    </span>
  );
}

function Handles() {
  return (
    <>
      {["-left-[6px] -top-[6px]", "-right-[6px] -top-[6px]", "-bottom-[6px] -left-[6px]", "-bottom-[6px] -right-[6px]"].map((p) => (
        <span key={p} aria-hidden className={`pointer-events-none absolute h-[9px] w-[9px] border-[1.5px] border-[var(--accent)] bg-white ${p}`} />
      ))}
    </>
  );
}

/* a canvas element: dashed frame edge, hover outline, or full selection with handles */
function Selected({ children, className = "", label, dashed = false, on = false, hover = false }: { children: ReactNode; className?: string; label?: string; dashed?: boolean; on?: boolean; hover?: boolean }) {
  const edge = on ? "border-[1.5px] border-[var(--accent)]" : hover ? "border border-[var(--accent)]" : dashed ? "border-[1.5px] border-dashed border-black/25" : "";
  return (
    <div className={`relative ${className}`}>
      {label ? <span className="absolute -top-6 left-0 text-[11px] font-medium text-[var(--accent)]">{label}</span> : null}
      {children}
      {edge ? <span aria-hidden className={`pointer-events-none absolute -inset-[3px] rounded-[2px] ${edge}`} /> : null}
      {on ? <Handles /> : null}
    </div>
  );
}

const LAYERS = [
  { t: "Hero", d: 0, kind: "frame" },
  { t: "Headline", d: 1, kind: "text" },
  { t: "Subline", d: 1, kind: "text" },
  { t: "Book button", d: 1, kind: "comp" },
  { t: "Portrait", d: 0, kind: "frame" },
  { t: "Cutout.png", d: 1, kind: "img" },
];

function LayerIcon({ kind }: { kind: string }) {
  if (kind === "frame") return <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden><path d="M3.5 1v10M8.5 1v10M1 3.5h10M1 8.5h10" /></svg>;
  if (kind === "text") return <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden><path d="M2 2.5h8M6 2.5V10" /></svg>;
  if (kind === "img") return <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden><rect x="1.5" y="2" width="9" height="8" rx="1" /><path d="m2 9 3-3 2 2 1.5-1.5L10 8" /></svg>;
  return <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden><path d="M6 1 11 6 6 11 1 6Z" /></svg>;
}

function ToolIcon({ i }: { i: number }) {
  const paths = [
    <path key="m" d="M4 3l9 4.5-3.8 1L7.5 12.5 4 3Z" />,
    <path key="f" d="M6 2v12M11 2v12M2 6h12M2 11h12" />,
    <path key="p" d="M3 13l2.5-.6L13 5 11 3 3.6 10.5 3 13Z" />,
    <path key="t" d="M3.5 3.5h9M8 3.5V13" />,
    <path key="c" d="M3 3.5h10v7H7.5L4.5 13v-2.5H3v-7Z" />,
  ];
  return <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden>{paths[i]}</svg>;
}

/* ================= HERO: a working Figma-style canvas ================= */
type Tool = "move" | "frame" | "pen" | "text" | "comment";
const CANVAS_TOOLS: { id: Tool; key: string; name: string; hint: string }[] = [
  { id: "move", key: "v", name: "Move", hint: "Drag to pan" },
  { id: "frame", key: "f", name: "Frame", hint: "Drag to draw a frame" },
  { id: "pen", key: "p", name: "Pen", hint: "Draw freely" },
  { id: "text", key: "t", name: "Text", hint: "Click to add text" },
  { id: "comment", key: "c", name: "Comment", hint: "Click to comment" },
];
const TOOL_CURSOR: Record<Tool, string> = { move: "cursor-grab active:cursor-grabbing", frame: "cursor-crosshair", pen: "cursor-crosshair", text: "cursor-text", comment: "cursor-cell" };
type UFrame = { id: string; x: number; y: number; w: number; h: number };
type UText = { id: string; x: number; y: number; v: string; editing: boolean };
type UNote = { id: string; x: number; y: number; v: string; editing: boolean };
type UStroke = { id: string; d: string };
type Pt = [number, number];

const CANVAS_OF: Record<string, string> = { "Cutout.png": "Portrait" };
const CUR_W = 110; // follower cursor + name tag footprint
const CUR_H = 44;
const GAP = 12;
const MAX_FRAMES = 3;
const STROKE_LIFE = 6000;

/* midpoint-quadratic smoothing for freehand points */
function smooth(pts: Pt[]) {
  if (!pts.length) return "";
  const f = (n: number) => Math.round(n * 10) / 10;
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  if (pts.length === 1) return `${d} l0.1 0`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i];
    const [nx, ny] = pts[i + 1];
    d += ` Q${f(x)} ${f(y)} ${f((x + nx) / 2)} ${f((y + ny) / 2)}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  return `${d} L${f(lx)} ${f(ly)}`;
}

/* focus after the pointer gesture finishes, so the click does not blur it */
function FocusInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const t = window.setTimeout(() => ref.current?.focus(), 0);
    return () => window.clearTimeout(t);
  }, []);
  return <input ref={ref} {...props} />;
}

export function CanvasHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  const [tool, setTool] = useState<Tool>("move");
  const [sel, setSel] = useState<string>("Headline");
  const [hov, setHov] = useState<string | null>(null);
  const [frames, setFrames] = useState<UFrame[]>([]);
  const [texts, setTexts] = useState<UText[]>([]);
  const [notes, setNotes] = useState<UNote[]>([]);
  const [strokes, setStrokes] = useState<UStroke[]>([]);
  const [draft, setDraft] = useState<{ x0: number; y0: number; x1: number; y1: number } | null>(null);
  const [ink, setInk] = useState("");
  const pts = useRef<Pt[]>([]);
  const count = useRef({ frame: 0, text: 0, id: 0 });
  const timers = useRef<number[]>([]);

  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const fx = useSpring(mx, { stiffness: 60, damping: 16, mass: 0.8 });
  const fy = useSpring(my, { stiffness: 60, damping: 16, mass: 0.8 });

  const local = (el: HTMLElement | null) => {
    const r = ref.current?.getBoundingClientRect();
    const e = el?.getBoundingClientRect();
    if (!r || !e) return null;
    return { l: e.left - r.left, t: e.top - r.top, r: e.right - r.left, b: e.bottom - r.top };
  };

  /* keep the follower cursor (box CUR_W x CUR_H at x,y) out of both frames */
  const place = (x: number, y: number) => {
    for (const el of [heroRef.current, portraitRef.current]) {
      const f = local(el);
      if (!f) continue;
      const L = f.l - CUR_W - GAP, T = f.t - CUR_H - GAP, R = f.r + GAP, B = f.b + GAP;
      if (x > L && x < R && y > T && y < B) {
        const opts = [[L, y, x - L], [R, y, R - x], [x, T, y - T], [x, B, B - y]] as const;
        const best = opts.reduce((a, o) => (o[2] < a[2] ? o : a));
        x = best[0]; y = best[1];
      }
    }
    mx.set(x); my.set(y);
  };

  useEffect(() => {
    const f = local(heroRef.current);
    if (f) { mx.jump(f.l + (f.r - f.l) * 0.55); my.jump(f.b + 36); }
    const t = timers.current;
    return () => t.forEach((id) => window.clearTimeout(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const removeItem = (id: string) => {
    setFrames((fs) => fs.filter((f) => f.id !== id));
    setTexts((ts) => ts.filter((t) => t.id !== id));
    setSel((s) => (s === id ? "Headline" : s));
  };

  const reset = () => {
    setFrames([]); setTexts([]); setNotes([]); setStrokes([]); setDraft(null); setInk("");
    pts.current = [];
    count.current = { frame: 0, text: 0, id: 0 };
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setSel("Headline");
  };

  /* shortcuts: V F P T C, Esc removes the selected (or last) frame */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.metaKey || e.ctrlKey || e.altKey || t?.closest("input, textarea, select, [contenteditable='true']")) return;
      const r = ref.current?.getBoundingClientRect();
      if (!r || r.bottom < 80 || r.top > window.innerHeight - 80) return;
      if (e.key === "Escape") {
        const own = [...frames.map((f) => f.id), ...texts.map((x) => x.id)];
        if (own.includes(sel)) removeItem(sel);
        else if (frames.length) removeItem(frames[frames.length - 1].id);
        return;
      }
      const hit = CANVAS_TOOLS.find((x) => x.key === e.key.toLowerCase());
      if (hit) setTool(hit.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [frames, texts, sel]);

  const pos = (e: { clientX: number; clientY: number }): Pt => {
    return boardRef.current ? localPoint(e, boardRef.current) : [0, 0];
  };
  const isUi = (e: { target: EventTarget }) => !!(e.target as HTMLElement).closest("[data-ui]");

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (tool === "move" || isUi(e)) return;
    const [x, y] = pos(e);
    if (tool === "frame") {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDraft({ x0: x, y0: y, x1: x, y1: y });
    } else if (tool === "pen") {
      e.currentTarget.setPointerCapture(e.pointerId);
      pts.current = [[x, y]];
      setInk(smooth(pts.current));
    } else if (tool === "text") {
      const id = `Text ${++count.current.text}`;
      setTexts((ts) => [...ts.filter((t) => t.v || !t.editing), { id, x, y, v: "", editing: true }]);
      setSel(id);
    } else {
      const id = `c${++count.current.id}`;
      setNotes((ns) => [...ns.filter((n) => n.v), { id, x, y, v: "", editing: true }]);
    }
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draft) {
      const [x, y] = pos(e);
      setDraft((d) => d && { ...d, x1: x, y1: y });
    } else if (tool === "pen" && pts.current.length) {
      pts.current.push(pos(e));
      setInk(smooth(pts.current));
    }
  };
  const onUp = () => {
    if (draft) {
      const x = Math.min(draft.x0, draft.x1), y = Math.min(draft.y0, draft.y1);
      const w = Math.abs(draft.x1 - draft.x0), h = Math.abs(draft.y1 - draft.y0);
      if (w > 12 && h > 12) {
        const id = `Frame ${++count.current.frame}`;
        setFrames((fs) => [...fs, { id, x, y, w, h }].slice(-MAX_FRAMES));
        setSel(id);
      }
      setDraft(null);
    }
    if (pts.current.length) {
      const id = `s${++count.current.id}`;
      const d = smooth(pts.current);
      pts.current = [];
      setInk("");
      setStrokes((s) => [...s, { id, d }]);
      timers.current.push(window.setTimeout(() => setStrokes((s) => s.filter((x) => x.id !== id)), STROKE_LIFE + 300));
    }
  };

  const commitText = (id: string, v: string) => {
    if (!v.trim()) { removeItem(id); return; }
    setTexts((ts) => ts.map((t) => (t.id === id ? { ...t, v: v.trim(), editing: false } : t)));
  };
  const commitNote = (id: string, v: string) => {
    setNotes((ns) => (v.trim() ? ns.map((n) => (n.id === id ? { ...n, v: v.trim(), editing: false } : n)) : ns.filter((n) => n.id !== id)));
  };

  /* selection + hover state shared by the canvas and the layers panel */
  const on = (k: string) => sel === k || CANVAS_OF[sel] === k;
  const hv = (k: string) => !on(k) && (hov === k || CANVAS_OF[hov ?? ""] === k);
  const pick = (k: string) => ({
    onPointerOver: (e: React.PointerEvent) => { e.stopPropagation(); setHov(k); },
    onClick: (e: React.MouseEvent) => { if (tool === "move") { e.stopPropagation(); setSel(k); } },
  });

  const layers = [
    ...[...texts].filter((t) => t.v || t.editing).reverse().map((t) => ({ t: t.id, d: 0, kind: "text" })),
    ...[...frames].reverse().map((f) => ({ t: f.id, d: 0, kind: "frame" })),
    ...LAYERS,
  ];
  const added = frames.length + texts.length + notes.length + strokes.length > 0;
  const hint = CANVAS_TOOLS.find((t) => t.id === tool)?.hint;

  return (
    <section ref={ref} className="sheet relative mx-2 mt-2 h-[calc(100*var(--svh))] min-h-[760px] overflow-hidden md:mx-3"
      onPointerLeave={() => setHov(null)}
      onPointerMove={(e) => {
        if (!ref.current || e.pointerType !== "mouse") return;
        const [lx, ly] = localPoint(e, ref.current);
        place(lx + 26, ly + 22);
      }}>
      {/* the board: pans with Move, takes drawing input with the other tools */}
      <motion.div ref={boardRef} drag={tool === "move"} dragConstraints={{ left: -260, right: 260, top: -160, bottom: 160 }} dragElastic={0.08} dragTransition={{ bounceStiffness: 200, bounceDamping: 24 }}
        className={`absolute inset-0 select-none ${TOOL_CURSOR[tool]}`}
        style={tool === "pen" || tool === "frame" ? { touchAction: "none" } : undefined}
        onPointerOver={() => setHov(null)}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
        onClickCapture={(e) => { if (tool !== "move" && !isUi(e)) { e.preventDefault(); e.stopPropagation(); } }}>
        <div aria-hidden className="dots absolute -inset-[400px] bg-[#fafafa]" />

        <div className="absolute left-1/2 top-[50%] w-[min(calc(92*var(--vw)),1000px)] -translate-x-1/2 -translate-y-1/2 md:flex md:items-start md:gap-14">
          {/* layers panel: pinned to the hero frame's top, live with the canvas */}
          <motion.aside data-ui initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}
            onPointerDownCapture={(e) => e.stopPropagation()}
            onPointerOver={(e) => { e.stopPropagation(); setHov(null); }}
            className="absolute right-[calc(100%+28px)] top-0 z-30 hidden w-44 cursor-default rounded-xl bg-white p-2 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.06] min-[1440px]:block">
            <p className="px-2 pb-1.5 pt-0.5 text-[11px] font-medium">Layers</p>
            {layers.map((l) => (
              <button key={l.t} type="button"
                onPointerOver={(e) => { e.stopPropagation(); setHov(l.t); }}
                onClick={() => setSel(l.t)}
                className={`flex w-full items-center gap-2 rounded-md py-1 pr-2 text-left text-[12px] transition-colors ${sel === l.t ? "bg-[var(--accent)] text-white" : hov === l.t ? "bg-black/[0.05] text-black" : "text-black/70"}`}
                style={{ paddingLeft: 8 + l.d * 14 }}>
                <LayerIcon kind={l.kind} /> {l.t}
              </button>
            ))}
          </motion.aside>

          {/* hero frame */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 }} className="md:w-[64%] md:shrink-0">
            <Selected label="Hero" dashed on={on("Hero")} hover={hv("Hero")}>
              <div ref={heroRef} {...pick("Hero")} className="bg-white px-6 py-10 shadow-[0_30px_70px_-40px_rgba(0,0,0,0.35)] md:px-12 md:py-14">
                <Selected on={on("Headline")} hover={hv("Headline")}>
                  <h1 {...pick("Headline")} className="display text-[clamp(2.5rem,min(calc(5*var(--vw)),calc(8*var(--vh))),4.6rem)] leading-[0.96]">
                    Interfaces people <span className="text-[var(--accent)]">trust</span> on the first screen
                  </h1>
                </Selected>
                <Selected className="mt-6 w-fit" on={on("Subline")} hover={hv("Subline")}>
                  <p {...pick("Subline")} className="max-w-sm text-[15px] leading-relaxed text-[var(--muted)]">Brand, UI and websites through UImitra. Google UX Design certified.</p>
                </Selected>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" onPointerDownCapture={(e) => e.stopPropagation()}>
                  <Selected on={on("Book button")} hover={hv("Book button")}>
                    <div {...pick("Book button")}><Button href={site.links.book}>Book a design call</Button></div>
                  </Selected>
                  <a href={site.links.uimitra} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium underline decoration-black/25 underline-offset-[5px] transition-colors hover:decoration-black">
                    Visit UImitra <span aria-hidden className="-rotate-45"><Arrow /></span>
                  </a>
                </div>
              </div>
            </Selected>
          </motion.div>

          {/* mobile portrait, with the collaborator cursor parked in the empty space to its left */}
          <div className="relative ml-auto mr-2 mt-12 w-36 md:hidden">
            <div className="rotate-2">
              <Selected label="Portrait" dashed on={on("Portrait")} hover={hv("Portrait")}>
                <div {...pick("Portrait")} className="relative aspect-[4/5] overflow-hidden bg-[#ffe6da]">
                  <Image src="/img/yatharth-cutout.png" alt="" fill sizes="144px" className="object-cover object-[50%_100%]" draggable={false} />
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-[#ffe6da] to-transparent" />
                </div>
              </Selected>
            </div>
            <motion.div className="pointer-events-none absolute right-[calc(100%+64px)] top-[45%]" animate={reduce ? undefined : { x: [0, 14, 0], y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
              <Pointer name="UImitra" color="#0b0b0b" />
            </motion.div>
          </div>

          {/* portrait frame */}
          <motion.div initial={{ opacity: 0, y: 40, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: 2 }} transition={{ duration: 1, ease: EASE, delay: 0.3 }}
            style={{ transformOrigin: "0% 0%" }} className="relative hidden flex-1 md:block">
            <Selected label="Portrait" dashed on={on("Portrait")} hover={hv("Portrait")}>
              <div ref={portraitRef} {...pick("Portrait")} className="relative aspect-[4/5] overflow-hidden bg-[#ffe6da]">
                <Image src="/img/yatharth-cutout.png" alt="Yatharth Chauhan" fill priority sizes="340px" className="object-cover object-[50%_100%]" draggable={false} />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-[#ffe6da] to-transparent" />
              </div>
            </Selected>
            {/* scripted collaborator cursor: drifts in the empty canvas under the portrait */}
            <motion.div className="pointer-events-none absolute left-[18%] top-[calc(100%+56px)] z-20" animate={reduce ? undefined : { x: [0, 40, 12, 0], y: [0, -10, 14, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}>
              <Pointer name="UImitra" color="#0b0b0b" />
            </motion.div>
          </motion.div>
        </div>

        {/* visitor additions, in board coordinates */}
        {frames.map((f) => (
          <div key={f.id} {...pick(f.id)} className="group absolute z-[5]" style={{ left: f.x, top: f.y, width: f.w, height: f.h }}>
            <span className="absolute -top-6 left-0 whitespace-nowrap text-[11px] font-medium text-[var(--accent)]">{f.id}</span>
            <div className="h-full w-full border-[1.5px] border-dashed border-[var(--accent)] bg-white/50" />
            {on(f.id) ? <Handles /> : null}
            {hv(f.id) ? <span aria-hidden className="pointer-events-none absolute -inset-[3px] border border-[var(--accent)]" /> : null}
            {on(f.id) ? <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[var(--accent)] px-1.5 py-0.5 text-[10px] font-medium text-white">{Math.round(f.w)} × {Math.round(f.h)}</span> : null}
            <button data-ui type="button" aria-label={`Remove ${f.id}`} onClick={() => removeItem(f.id)}
              className={`absolute -right-2 -top-7 grid h-5 w-5 place-items-center rounded-full bg-white text-[13px] leading-none text-black/60 ring-1 ring-black/10 transition-opacity hover:text-black ${on(f.id) ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus:opacity-100"}`}>×</button>
          </div>
        ))}
        {draft ? (
          <div className="pointer-events-none absolute z-[6] border-[1.5px] border-[var(--accent)] bg-[var(--accent)]/[0.04]"
            style={{ left: Math.min(draft.x0, draft.x1), top: Math.min(draft.y0, draft.y1), width: Math.abs(draft.x1 - draft.x0), height: Math.abs(draft.y1 - draft.y0) }}>
            <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[var(--accent)] px-1.5 py-0.5 text-[10px] font-medium text-white">
              {Math.round(Math.abs(draft.x1 - draft.x0))} × {Math.round(Math.abs(draft.y1 - draft.y0))}
            </span>
          </div>
        ) : null}

        <svg aria-hidden className="pointer-events-none absolute inset-0 z-[6] h-full w-full overflow-visible">
          {strokes.map((s) => (
            <motion.path key={s.id} d={s.d} fill="none" stroke="var(--accent)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"
              initial={{ opacity: 1 }} animate={reduce ? undefined : { opacity: 0 }} transition={{ delay: (STROKE_LIFE - 1000) / 1000, duration: 1 }} />
          ))}
          {ink ? <path d={ink} fill="none" stroke="var(--accent)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /> : null}
        </svg>

        {texts.map((t) => (
          <div key={t.id} className="absolute z-[7]" style={{ left: t.x, top: t.y - 18 }}>
            {t.editing ? (
              <FocusInput data-ui aria-label="Canvas text" placeholder="Type something" defaultValue={t.v}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === "Escape") e.currentTarget.blur(); }}
                onBlur={(e) => commitText(t.id, e.currentTarget.value)}
                className="display min-w-[9ch] border-[1.5px] border-[var(--accent)] bg-transparent px-1 text-[28px] leading-tight outline-none [field-sizing:content] placeholder:text-black/25" />
            ) : (
              <Selected on={on(t.id)} hover={hv(t.id)}>
                <p {...pick(t.id)} className="display whitespace-nowrap px-1 text-[28px] leading-tight">{t.v}</p>
              </Selected>
            )}
          </div>
        ))}

        {notes.map((n) => (
          <div key={n.id} data-ui className="absolute z-[8] flex cursor-default items-start gap-2" style={{ left: n.x, top: n.y - 28 }}>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full rounded-bl-[3px] bg-[var(--accent)] text-white shadow-[0_2px_6px_rgba(0,0,0,0.2)] ring-2 ring-white"><ToolIcon i={4} /></span>
            {n.editing ? (
              <form onSubmit={(e) => { e.preventDefault(); commitNote(n.id, new FormData(e.currentTarget).get("note")?.toString() ?? ""); }}>
                <FocusInput name="note" aria-label="Comment" placeholder="Add a comment" autoComplete="off"
                  onKeyDown={(e) => { if (e.key === "Escape") e.currentTarget.blur(); }}
                  onBlur={(e) => commitNote(n.id, e.currentTarget.value)}
                  className="h-8 w-48 rounded-lg bg-white px-2.5 text-[12px] shadow-[0_8px_20px_-10px_rgba(0,0,0,0.3)] outline-none ring-1 ring-black/10 focus:ring-[var(--accent)]" />
              </form>
            ) : (
              <p className="max-w-[220px] rounded-xl rounded-tl-sm bg-white px-3 py-2 text-[12px] leading-snug shadow-[0_8px_20px_-10px_rgba(0,0,0,0.3)] ring-1 ring-black/[0.06]">{n.v}</p>
            )}
          </div>
        ))}
      </motion.div>

      {/* follower cursor: chases your mouse but never sits on a frame */}
      <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0 z-40 hidden md:block" style={{ x: fx, y: fy }}>
        <Pointer name="Yatharth" color="var(--accent)" />
      </motion.div>

      {/* toolbar */}
      <div role="toolbar" aria-label="Canvas tools" className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-2xl bg-white p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.06]">
        {CANVAS_TOOLS.map((t, i) => (
          <button key={t.id} type="button" aria-label={`${t.name} (${t.key.toUpperCase()})`} title={`${t.name}  ${t.key.toUpperCase()}`} aria-pressed={tool === t.id} onClick={() => setTool(t.id)}
            className={`grid h-9 w-9 place-items-center rounded-xl transition-colors ${tool === t.id ? "bg-[var(--accent)] text-white" : "text-black/60 hover:bg-black/[0.05] hover:text-black"}`}>
            <ToolIcon i={i} />
          </button>
        ))}
        <span className="mx-1 h-5 w-px bg-black/10" />
        <span className={`whitespace-nowrap px-2 text-[12px] text-[var(--muted)] ${added ? "hidden sm:inline" : ""}`}>{hint}</span>
        {added ? (
          <button type="button" onClick={reset} className="whitespace-nowrap px-2 text-[12px] font-medium underline decoration-black/25 underline-offset-4 hover:decoration-black">Reset</button>
        ) : null}
      </div>
      <span className="absolute bottom-7 right-6 z-30 hidden rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-medium shadow-sm ring-1 ring-black/[0.06] md:block">100%</span>
    </section>
  );
}

/* ================= STATEMENT ================= */
export function Statement() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-32 text-center md:py-40">
      <In>
        <p className="display mx-auto max-w-4xl text-[clamp(2.6rem,min(calc(6.4*var(--vw)),calc(10.24*var(--vh))),6rem)] leading-[1]">
          UI meets{" "}
          <span className="relative inline-block">
            trust.
            <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-[0.22em] w-full text-[var(--accent)]" fill="none" aria-hidden>
              <motion.path d="M3 13 C 50 4, 110 4, 197 11" stroke="currentColor" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.3, ease: EASE }} />
            </svg>
          </span>
          <br />
          <span className="text-black/25">UX meets </span>
          <span className="relative inline-block">
            Mitra.
            <svg viewBox="0 0 220 120" className="absolute -inset-x-[12%] -inset-y-[22%] h-[144%] w-[124%] text-[var(--accent)]" fill="none" aria-hidden>
              <motion.path d="M30 70 C 20 20, 190 8, 205 55 C 215 100, 60 118, 22 82 C 10 70, 30 40, 70 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.7, ease: EASE }} />
            </svg>
          </span>
        </p>
      </In>
      <In delay={0.15} className="mt-14 flex flex-wrap items-center justify-center gap-3">
        <a href={site.links.uimitra} target="_blank" rel="noreferrer" className="bubble inline-flex items-center gap-3 py-2 pl-4 pr-2 transition-transform hover:-translate-y-0.5">
          <Image src="/img/logo-uimitra.svg" alt="UImitra" width={92} height={19} className="h-[18px] w-auto" />
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent)] text-white"><Arrow /></span>
        </a>
        <span className="bubble inline-flex items-center gap-2 px-4 py-3 text-[13px] font-medium"><Mark name="google" size={16} /> Google UX Design certified</span>
      </In>
    </section>
  );
}

/* ================= WORK: drag gallery ================= */
export function DragGallery() {
  const outer = useRef<HTMLDivElement>(null);
  const tints = ["#ffe6da", "#f1f1f1", "#fff1e8", "#ececec"];
  return (
    <section className="sheet relative mx-2 overflow-hidden py-20 md:mx-3 md:py-24">
      <div className="mx-auto mb-12 flex max-w-[1240px] items-end justify-between gap-6 px-5 md:px-10">
        <In><h2 className={H2}>Work, side by side</h2></In>
        <span className="flex shrink-0 items-center gap-2 rounded-full bg-[var(--soft)] px-4 py-2 text-[12px] font-medium">
          <svg viewBox="0 0 20 12" className="h-3 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 2 1 6l4 4M15 2l4 4-4 4M1 6h18" /></svg>
          Drag
        </span>
      </div>
      <div ref={outer} className="overflow-hidden pr-5" style={{ paddingLeft: "max(20px, calc((100% - 1240px) / 2 + 40px))" }}>
        <motion.div drag="x" dragConstraints={outer} dragElastic={0.06} className="flex w-max cursor-grab gap-3 active:cursor-grabbing">
          {work.map((w, i) => (
            <motion.article key={w.name} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className={`group relative shrink-0 overflow-hidden rounded-[28px] ${w.img ? "w-[calc(82*var(--vw))] md:w-[620px]" : "w-[calc(70*var(--vw))] md:w-[340px]"}`}>
              <div className="relative h-[380px] md:h-[440px]" style={{ background: w.img ? "#f1f1f1" : tints[i % tints.length] }}>
                {w.img ? (
                  <Image src={w.img} alt={w.name} fill sizes="(min-width: 768px) 620px, 82vw" className="object-cover object-top" draggable={false} />
                ) : (
                  <div className="flex h-full flex-col justify-between p-7">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[13px] font-semibold">{w.name.slice(0, 1)}</span>
                    <p className="display text-[clamp(2.2rem,min(calc(3.4*var(--vw)),calc(5.44*var(--vh))),3rem)]">{w.name}</p>
                  </div>
                )}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-[20px] bg-white/90 px-4 py-3 backdrop-blur">
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-medium">{w.name}</p>
                    <p className="truncate text-[12px] text-[var(--muted)]">{w.kind} · {w.client}</p>
                  </div>
                  <a href={w.href} target="_blank" rel="noreferrer" aria-label={`Open ${w.name}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-white transition-transform group-hover:-rotate-45"><Arrow /></a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ================= SERVICES: sticky stacked cards ================= */
/* logo construction: golden-ratio guides draw first, the mark traces the guides, then a lockup lands */
const PHI = 1.618;
function BrandViz() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const st = inView || reduce ? "on" : "off";
  const draw = (delay: number, duration = 0.9) => ({ off: { pathLength: 0, opacity: 0 }, on: { pathLength: 1, opacity: 1, transition: { duration: reduce ? 0 : duration, delay: reduce ? 0 : delay, ease: EASE } } });
  const fade = (delay: number) => ({ off: { opacity: 0, y: 8 }, on: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : delay, ease: EASE } } });
  const r1 = 80, r2 = r1 / PHI, r3 = r2 / PHI;
  const circles = [[120, 128, r1], [120, 128 + r1 - r2, r2], [120, 48 + r3, r3]];
  return (
    <div ref={ref} className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-10">
      <svg viewBox="0 0 240 240" className="min-h-0 w-auto flex-1" fill="none" aria-hidden>
        <g stroke="#0b0b0b" strokeOpacity=".16" strokeWidth=".75">
          <motion.path d="M20 128H220M120 30V226M20 176H220" variants={draw(0, 0.8)} initial="off" animate={st} />
          {circles.map(([cx, cy, r], i) => (
            <motion.circle key={i} cx={cx} cy={cy} r={r} variants={draw(0.15 + i * 0.15, 1)} initial="off" animate={st} />
          ))}
          <motion.path d="M48 228 L120 72 L192 228" strokeDasharray="2 3" variants={draw(0.6, 0.8)} initial="off" animate={st} />
        </g>
        <g stroke="var(--accent)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
          <motion.path d="M120 72 L72 176" variants={draw(1.3, 0.6)} initial="off" animate={st} />
          <motion.path d="M120 72 L168 176" variants={draw(1.55, 0.6)} initial="off" animate={st} />
        </g>
      </svg>

      <div className="flex items-center gap-6">
        <motion.span variants={fade(2.2)} initial="off" animate={st} className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden><path d="M12 4 L6 18 M12 4 L18 18" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" /></svg>
          <span className="display text-[20px] leading-none">Wordmark</span>
        </motion.span>
        <span className="h-6 w-px bg-black/10" />
        <span className="flex gap-1.5">
          {["var(--accent)", "#0b0b0b", "#f6f3ee"].map((c, i) => (
            <motion.span key={c} variants={fade(2.4 + i * 0.1)} initial="off" animate={st} className="h-6 w-6 rounded-md ring-1 ring-black/10" style={{ background: c }} />
          ))}
        </span>
        <span className="h-6 w-px bg-black/10" />
        <motion.span variants={fade(2.8)} initial="off" animate={st} className="display text-[26px] leading-none">Aa</motion.span>
      </div>
    </div>
  );
}
function AppViz() {
  return (
    <div className="flex h-full items-end justify-center gap-4 pt-8">
      <div className="h-[92%] w-[46%] max-w-[210px] rounded-t-[28px] bg-white p-3 pb-0 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.06]">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-black/10" />
        <div className="h-20 rounded-2xl bg-[var(--accent)]" />
        {[0, 1, 2].map((i) => (
          <motion.div key={i} className="mt-2 flex items-center gap-2 rounded-xl bg-[var(--soft)] p-2" initial={{ x: 20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.12 }}>
            <span className="h-6 w-6 rounded-full bg-black/10" />
            <span className="h-2 flex-1 rounded-full bg-black/10" />
          </motion.div>
        ))}
      </div>
      <div className="mb-6 hidden space-y-2 sm:block">
        {["Button", "Input", "Card", "Tab bar"].map((c, i) => (
          <motion.p key={c} className="flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-[11px] font-medium ring-1 ring-black/[0.06]" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1 }}>
            <span className="text-[var(--accent)]"><LayerIcon kind="comp" /></span>{c}
          </motion.p>
        ))}
      </div>
    </div>
  );
}
function WebViz() {
  return (
    <div className="flex h-full items-end px-6 pt-8">
      <div className="h-[92%] w-full overflow-hidden rounded-t-[18px] bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.06]">
        <div className="flex items-center gap-1.5 border-b border-black/[0.05] px-3 py-2.5">
          <span className="h-2 w-2 rounded-full bg-black/10" /><span className="h-2 w-2 rounded-full bg-black/10" /><span className="h-2 w-2 rounded-full bg-black/10" />
        </div>
        <div className="p-5">
          <div className="mx-auto h-3 w-2/3 rounded-full bg-black/80" />
          <div className="mx-auto mt-2 h-3 w-1/2 rounded-full bg-black/80" />
          <div className="mx-auto mt-4 h-6 w-24 rounded-full bg-[var(--accent)]" />
          <div className="mt-6 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div key={i} className="h-20 rounded-xl bg-[var(--soft)]" initial={{ y: 16, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.1 }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
function AuditViz() {
  const pins = [
    { x: "22%", y: "24%", n: "Low contrast" },
    { x: "62%", y: "48%", n: "Tap target too small" },
    { x: "30%", y: "72%", n: "Empty state missing" },
  ];
  return (
    <div className="relative h-full p-6">
      <div className="h-full rounded-[18px] bg-white p-5 ring-1 ring-black/[0.06]">
        <div className="h-3 w-1/3 rounded-full bg-black/15" />
        <div className="mt-4 h-16 rounded-xl bg-[var(--soft)]" />
        <div className="mt-3 grid grid-cols-2 gap-2"><div className="h-16 rounded-xl bg-[var(--soft)]" /><div className="h-16 rounded-xl bg-[var(--soft)]" /></div>
        <div className="mt-3 h-10 rounded-xl bg-[var(--soft)]" />
      </div>
      {pins.map((p, i) => (
        <motion.div key={p.n} className="absolute flex items-center gap-2" style={{ left: p.x, top: p.y }} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.2, type: "spring", stiffness: 260, damping: 16 }}>
          <span className="grid h-6 w-6 place-items-center rounded-full rounded-bl-none bg-[var(--accent)] text-[11px] font-semibold text-white">{i + 1}</span>
          <span className="whitespace-nowrap rounded-lg bg-[#1e1e1e] px-2 py-1 text-[11px] text-white">{p.n}</span>
        </motion.div>
      ))}
    </div>
  );
}

const SERVICES = [
  { t: "Brand identity", b: "Logo, palette, type and a short guideline document.", tags: ["Logo", "Identity", "Guidelines"], viz: <BrandViz /> },
  { t: "App and SaaS UI", b: "Screens, components and a Figma design system.", tags: ["UX research", "Mobile app", "Design system"], viz: <AppViz /> },
  { t: "Website", b: "Design and build of a marketing site, made to turn visitors into calls.", tags: ["Landing pages", "Next.js", "Framer", "SEO"], viz: <WebViz /> },
  { t: "UX audit", b: "A review of your product with prioritised fixes.", tags: ["Heuristics", "Flows", "Fix list"], viz: <AuditViz /> },
];

function ServiceCard({ s, i, n, progress }: { s: (typeof SERVICES)[number]; i: number; n: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.04]);
  return (
    <div className="sticky pb-6" style={{ top: `${96 + i * 22}px` }}>
      <motion.div style={{ scale }} className="grid origin-top md:h-[440px] overflow-hidden rounded-[36px] bg-white shadow-[0_-20px_60px_-40px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.06] md:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col justify-between gap-10 p-7 md:p-10">
          <div className="flex items-start justify-between gap-4">
            <h3 className="display text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)]">{s.t}</h3>
            <span className="display text-[40px] font-medium leading-none text-[var(--accent)]">0{i + 1}</span>
          </div>
          <div>
            <p className="max-w-sm text-[14px] leading-relaxed text-[var(--muted)]">{s.b}</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {s.tags.map((t) => <span key={t} className="rounded-full bg-[var(--soft)] px-3 py-1.5 text-[12px] font-medium">{t}</span>)}
            </div>
            <p className="mt-6 text-[13px] font-medium">Custom quote</p>
          </div>
        </div>
        <div className="relative hidden bg-[var(--soft)] md:block">{s.viz}</div>
      </motion.div>
    </div>
  );
}

export function ServiceDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollYProgress = useScrollProgress(ref, ["start start", "end end"]);
  return (
    <section className="mx-auto max-w-[1180px] px-4 pt-28 md:px-6">
      <div className="mb-12 grid gap-4 md:grid-cols-2 md:items-end">
        <In><h2 className={H2}>Four ways I can help</h2></In>
        <p className="max-w-sm text-[14px] leading-relaxed text-[var(--muted)] md:justify-self-end">Start with one. Most projects begin with an audit or a brand.</p>
      </div>
      <div ref={ref} className="relative">
        {SERVICES.map((s, i) => <ServiceCard key={s.t} s={s} i={i} n={SERVICES.length} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}

/* ================= PROCESS: prototype-linked frames ================= */
const FLOW = [
  { t: "Art direction", b: "Research and wireframes to set the direction.", sketch: "M8 30h40M8 40h28M8 50h34" },
  { t: "UI/UX design", b: "High-fidelity screens built around the user.", sketch: "M8 28h48v24H8zM14 36h20" },
  { t: "Development", b: "Built and tested for speed and usability.", sketch: "M18 30l-8 10 8 10M46 30l8 10-8 10M36 26l-8 28" },
  { t: "Handover", b: "Files, components and docs, all yours.", sketch: "M10 40l12 12 30-26" },
];
export function Prototype() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollYProgress = useScrollProgress(ref, ["start 80%", "end 60%"]);
  const len = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-32 md:px-6">
      <In><h2 className={`${H2} mb-20 max-w-2xl`}>From sketch to handover</h2></In>
      <div ref={ref} className="relative">
        <div className="relative grid gap-5 md:grid-cols-4 md:gap-12">
          {FLOW.map((f, i) => (
            <In key={f.t} delay={i * 0.08} className={i % 2 ? "md:translate-y-14" : ""}>
              <div className="relative">
                <p className="mb-2 text-[11px] font-medium text-[var(--muted)]">Frame {i + 1}</p>
                <div className="rounded-[22px] bg-white p-5 md:h-[290px] shadow-[0_24px_50px_-34px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.06]">
                  <div className="dots grid h-28 place-items-center rounded-2xl bg-[var(--soft)]">
                    <svg viewBox="0 0 64 80" className="h-16 w-14 text-black/70" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <motion.path d={f.sketch} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: EASE }} />
                    </svg>
                  </div>
                  <p className="mt-5 text-[20px] font-medium tracking-tight">{f.t}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted)]">{f.b}</p>
                </div>
                {/* prototype noodle to the next frame */}
                {i < FLOW.length - 1 ? (
                  <>
                    <svg viewBox="0 0 48 56" className={`absolute left-full hidden h-14 w-12 overflow-visible md:block ${i % 2 ? "top-[calc(50%+11px)] -translate-y-full" : "top-[calc(50%+11px)]"}`} fill="none" aria-hidden>
                      <motion.path d={i % 2 ? "M0 56 C 30 56, 18 0, 48 0" : "M0 0 C 30 0, 18 56, 48 56"} stroke="var(--accent)" strokeWidth="2" style={{ pathLength: len }} />
                    </svg>
                    <span className="absolute -right-[7px] top-[calc(50%+4px)] hidden h-3.5 w-3.5 rounded-full border-2 border-white bg-[var(--accent)] shadow md:block" />
                  </>
                ) : null}
                {i > 0 ? <span className="absolute -left-[7px] top-[calc(50%+4px)] hidden h-3.5 w-3.5 rounded-full border-2 border-[var(--accent)] bg-white md:block" /> : null}
              </div>
            </In>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= TOOLS: draggable bubbles + certificate ================= */
const TOOLS = [
  { n: "figma", x: "4%", y: "17%", s: 96 },
  { n: "framer", x: "20%", y: "21%", s: 78 },
  { n: "canva", x: "36%", y: "14%", s: 84 },
  { n: "photoshop", x: "52%", y: "22%", s: 74 },
  { n: "illustrator", x: "68%", y: "15%", s: 80 },
  { n: "xd", x: "83%", y: "20%", s: 70 },
  { n: "aftereffects", x: "6%", y: "42%", s: 72 },
  { n: "premierepro", x: "22%", y: "46%", s: 76 },
  { n: "webflow", x: "38%", y: "39%", s: 68 },
  { n: "miro", x: "54%", y: "47%", s: 70 },
  { n: "notion", x: "70%", y: "40%", s: 64 },
  { n: "sketch", x: "85%", y: "45%", s: 66 },
  { n: "midjourney", x: "4%", y: "66%", s: 74 },
  { n: "higgsfield", x: "20%", y: "70%", s: 78 },
  { n: "flow", x: "36%", y: "63%", s: 72 },
  { n: "nanobanana", x: "52%", y: "71%", s: 70 },
  { n: "krea", x: "68%", y: "64%", s: 64 },
  { n: "nextjs", x: "83%", y: "69%", s: 66 },
];
export function ToolBox() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <section className="mx-auto grid max-w-[1240px] gap-2 px-4 pb-28 md:grid-cols-[1.3fr_1fr] md:px-6">
      <div ref={box} className="sheet dots relative h-[520px] overflow-hidden">
        <p className="absolute left-7 top-7 text-[20px] font-medium tracking-tight">Tools I design with</p>
        <p className="absolute bottom-7 left-7 text-[12px] text-[var(--muted)]">Go on, move them around.</p>
        {TOOLS.map((t, i) => (
          <motion.div key={t.n} drag dragConstraints={box} dragElastic={0.2} whileDrag={{ scale: 1.1 }} whileHover={{ scale: 1.05 }}
            className="bubble absolute grid cursor-grab place-items-center active:cursor-grabbing" style={{ left: t.x, top: t.y, width: t.s, height: t.s }}
            initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 160, damping: 16, delay: i * 0.07 }}>
            <Mark name={t.n} size={Math.round(t.s * 0.42)} />
          </motion.div>
        ))}
      </div>
      <In className="h-full">
        <div className="relative flex h-full min-h-[520px] flex-col justify-between overflow-hidden rounded-[40px] bg-[var(--accent)] p-8 text-white">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white"><Mark name="google" size={28} /></span>
          <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-white/15" />
          <div>
            <p className="display text-[clamp(2rem,min(calc(3*var(--vw)),calc(4.8*var(--vh))),2.8rem)]">Google UX Design</p>
            <p className="mt-2 text-[14px] text-white/75">Certified. Research, wireframes, prototypes and usability tests.</p>
          </div>
        </div>
      </In>
    </section>
  );
}

/* ================= QUESTIONS + STICKY NOTE CLOSE ================= */
export function DesignClose() {
  return (
    <>
      <section className="mx-auto grid max-w-[1240px] gap-10 px-4 pb-28 md:grid-cols-[0.8fr_1.2fr] md:px-6">
        <In><h2 className={H2}>Questions</h2></In>
        <div className="[&>div]:mx-0 [&>div]:max-w-none">
          <FAQ
            items={[
              { q: "Do you design and build?", a: "Yes. UImitra designs and Webxela builds, so one team owns the result." },
              { q: "Can you redesign an existing product?", a: "Yes. Most projects start with a UX audit of what you have." },
              { q: "What do I get at the end?", a: "Figma files, a component library and the live product or site." },
            ]}
          />
        </div>
      </section>

      <section className="sheet dots relative mx-2 mb-2 overflow-hidden bg-[#fafafa] px-4 py-28 md:mx-3 md:py-36">
        <motion.div initial={{ rotate: -6, y: 40, opacity: 0 }} whileInView={{ rotate: -2, y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 120, damping: 16 }}
          className="relative mx-auto max-w-[640px] bg-[#ffd9c7] p-8 shadow-[0_40px_60px_-30px_rgba(0,0,0,0.35)] md:p-12">
          <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 rotate-2 bg-white/70" />
          <h2 className="display text-[clamp(2.4rem,min(calc(5*var(--vw)),calc(8*var(--vh))),4.2rem)]">Let&apos;s design something people trust</h2>
          <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-black/60">Send the product, the deadline and what feels off. I reply with a plan.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button href={site.links.book}>Book a design call</Button>
            <a href={site.links.uimitra} target="_blank" rel="noreferrer" className="label border-b border-current pb-0.5 transition-opacity hover:opacity-60">Visit UImitra</a>
          </div>
          <motion.div aria-hidden className="pointer-events-none absolute bottom-3 left-[38%] hidden md:block" initial={{ x: 160, y: 60, opacity: 0 }} whileInView={{ x: 0, y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE, delay: 0.6 }}>
            <Pointer name="Yatharth" color="var(--accent)" />
          </motion.div>
        </motion.div>

        <motion.div aria-hidden className="absolute left-[18%] top-[22%] hidden md:block" animate={{ x: [0, 30, 0], y: [0, 20, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
          <Pointer name="UImitra" color="#0b0b0b" />
        </motion.div>
      </section>
    </>
  );
}
