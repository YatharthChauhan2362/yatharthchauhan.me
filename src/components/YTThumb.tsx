"use client";

/* YouTube thumbnail: asks for the HD frame (1280x720) and falls back to hqdefault
   (480x360) when a video has none. Used on the home grid and the /youtube page. */
import Image from "next/image";
import { useState } from "react";

const hq = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const maxres = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

export function Thumb({ id, alt = "", sizes, className = "", hd = false, priority = false }: { id: string; alt?: string; sizes: string; className?: string; hd?: boolean; priority?: boolean }) {
  const [src, setSrc] = useState(hd ? maxres(id) : hq(id));
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} onError={() => setSrc(hq(id))} className={className} />;
}
