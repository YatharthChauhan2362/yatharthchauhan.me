/* Rounded counts always read as "at least": 970315 -> "970K+", 12800 -> "12.8K+", 2130000 -> "2.13M+" */
export function fmt(n: number) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(2).replace(/\.?0+$/, "")}M+`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(n >= 1e5 ? 0 : 1).replace(/\.0$/, "")}K+`;
  return `${n}`;
}
