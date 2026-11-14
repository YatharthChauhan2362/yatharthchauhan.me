import Image from "next/image";

/*
  Brand mark = Yatharth's photo in a circle (same crop as src/app/icon.png).
  Regenerate both from public/img/yatharth.png if the photo changes (now the white studio portrait, 2026-11-14; favicon icon.png kept as before).
*/
export function BrandMark({ size = 28, ring = "white" }: { size?: number; ring?: "white" | "dark" }) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-full ring-2 ${ring === "white" ? "ring-white/90" : "ring-black/10"}`}
      style={{ width: size, height: size }}
    >
      <Image src="/img/avatar-yc.png" alt="Yatharth Chauhan" fill sizes={`${size * 2}px`} className="object-cover" />
    </span>
  );
}
