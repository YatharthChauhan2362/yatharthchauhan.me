"use client";

/* Small animated SVG charts. Direct labels, one accent color, no chart library. */

import { motion } from "motion/react";
import { useState } from "react";

const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K` : `${n}`);

export function AreaChart({ data, height = 220 }: { data: { label: string; value: number }[]; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 600;
  const H = height;
  const max = Math.max(...data.map((d) => d.value)) * 1.1;
  const pts = data.map((d, i) => [(i / (data.length - 1)) * W, H - (d.value / max) * (H - 20)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
  const area = `${line} L${W},${H} L0,${H} Z`;
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H + 24}`} className="w-full overflow-visible" onPointerLeave={() => setHover(null)}>
        <defs>
          <linearGradient id="ag" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--accent)" stopOpacity=".45" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path d={area} fill="url(#ag)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.8, duration: 0.8 }} />
        <motion.path d={line} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinejoin="round"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} />
        {pts.map(([x, y], i) => (
          <g key={i} onPointerEnter={() => setHover(i)}>
            <rect x={x - W / data.length / 2} y={0} width={W / data.length} height={H} fill="transparent" />
            <circle cx={x} cy={y} r={hover === i ? 7 : 0} fill="var(--accent)" style={{ transition: "r .2s" }} />
            <text x={x} y={H + 20} textAnchor="middle" className="fill-[var(--muted)] font-mono text-[11px]">{data[i].label}</text>
          </g>
        ))}
      </svg>
      {hover !== null && (
        <div className="pointer-events-none absolute -top-2 rounded-lg bg-[var(--ink)] px-3 py-1.5 font-mono text-xs text-[var(--bg)]"
          style={{ left: `${(hover / (data.length - 1)) * 100}%`, transform: "translateX(-50%)" }}>
          {data[hover].value.toLocaleString("en-IN")}
        </div>
      )}
    </div>
  );
}

export function BarList({ data, unit = "" }: { data: { label: string; value: number; icon?: React.ReactNode }[]; unit?: string }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <ul className="space-y-2.5">
      {data.map((d, i) => (
        <li key={d.label} className="relative overflow-hidden rounded-xl">
          <motion.div className="absolute inset-y-0 left-0 rounded-xl bg-[var(--accent)]" style={{ width: `${(d.value / max) * 100}%`, transformOrigin: "left", opacity: i ? 0.22 : 0.9 }}
            initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
          <div className={`relative flex items-center justify-between px-4 py-2.5 text-sm ${i ? "" : "text-[var(--accent-ink)] font-semibold"}`}>
            <span className="flex items-center gap-2">{d.icon}{d.label}</span>
            <span className="font-mono">{fmt(d.value)}{unit}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Donut({ data, size = 180 }: { data: { label: string; value: number }[]; size?: number }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const r = 70;
  const C = 2 * Math.PI * r;
  const offsets = data.map((_, i) => data.slice(0, i).reduce((s, d) => s + (d.value / total) * C, 0));
  return (
    <div className="flex items-center gap-6">
      <svg viewBox="0 0 180 180" width={size} height={size} className="-rotate-90">
        <circle cx="90" cy="90" r={r} fill="none" stroke="var(--line)" strokeWidth="22" />
        {data.map((d, i) => {
          const len = (d.value / total) * C;
          return (
            <motion.circle key={d.label} cx="90" cy="90" r={r} fill="none" stroke="var(--accent)" strokeOpacity={i ? 0.3 : 1} strokeWidth="22"
              strokeDasharray={`${len} ${C}`} strokeDashoffset={-offsets[i]}
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.25, duration: 0.9 }} />
          );
        })}
      </svg>
      <ul className="space-y-2 text-sm">
        {data.map((d, i) => (
          <li key={d.label} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-[var(--accent)]" style={{ opacity: i ? 0.3 : 1 }} />
            {d.label} <span className="font-mono text-[var(--muted)]">{Math.round((d.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Columns({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex h-44 items-end gap-3">
      {data.map((d, i) => (
        <div key={d.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
          <span className="font-mono text-xs">{d.value}%</span>
          <motion.div className="w-full rounded-t-lg bg-[var(--accent)]" style={{ height: `${(d.value / max) * 100}%`, transformOrigin: "bottom", opacity: d.value === max ? 1 : 0.35 }}
            initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
          <span className="font-mono text-[11px] text-[var(--muted)]">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
