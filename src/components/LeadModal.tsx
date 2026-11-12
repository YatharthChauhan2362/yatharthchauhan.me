"use client";

/*
  Lead pop-up, mounted once by Shell. Any link to "#contact" or "#contact-<key>" (keys in
  src/lib/contact.ts) opens the contact form on top of the page with that topic picked, so
  visitors never lose their place. Opening a page with that hash opens it too, so the links
  can be shared. A centred dialog on desktop; on phones a full screen that opens from the top,
  so the keyboard never covers the fields and the page behind stays frozen (lockScroll). Esc,
  the backdrop or the close button shut it and clear the hash.
*/
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, lockScroll } from "./motion";
import { ContactForm } from "./ContactForm";
import { TOPIC_KEYS, WORLD_TOPICS, type Topic } from "@/lib/contact";

const HASH = /^#contact(?:-([a-z]+))?$/;

export function LeadModal({ world }: { world: string }) {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [n, setN] = useState(0); // remounts the form on every open, so it starts fresh
  const base = WORLD_TOPICS[world] ?? WORLD_TOPICS.home;

  const openFrom = useCallback((hash: string) => {
    const m = HASH.exec(hash);
    if (!m) return false;
    setTopic((m[1] && TOPIC_KEYS[m[1]]) || base[0]);
    setN((v) => v + 1);
    return true;
  }, [base]);

  const close = useCallback(() => {
    setTopic(null);
    if (HASH.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  }, []);

  /* links: catch clicks before Next's router (it changes the hash without a hashchange event) */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='#contact']");
      const href = a?.getAttribute("href");
      if (!href || !openFrom(href)) return;
      e.preventDefault();
      history.replaceState(null, "", href);
    };
    const onHash = () => { openFrom(location.hash); };
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHash);
    openFrom(location.hash); // eslint-disable-line react-hooks/set-state-in-effect -- shared link: the hash only exists in the browser
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, [openFrom]);

  /* while open: Esc closes, the page behind doesn't scroll */
  useEffect(() => {
    if (!topic) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const unlock = lockScroll();
    window.addEventListener("keydown", onKey);
    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
    };
  }, [topic, close]);

  const topics = topic && !base.includes(topic) ? [topic, ...base] : base;

  return (
    <AnimatePresence>
      {topic && (
        <motion.div key="lead" className="fixed inset-0 z-[80] flex items-start justify-center md:items-center md:p-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <button type="button" aria-label="Close" onClick={close} className="absolute inset-0 cursor-default bg-black/40 backdrop-blur-[2px]" />
          <motion.div role="dialog" aria-modal="true" aria-label="Contact form"
            initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}
            data-lenis-prevent
            className="relative h-[100dvh] w-full max-w-[960px] overflow-y-auto overscroll-contain bg-white md:h-auto md:max-h-[calc(92*var(--svh))] md:rounded-[28px] md:bg-transparent">
            <ContactForm key={n} topic={topic} topics={topics} topicCopy autoFocus />
            <button type="button" onClick={close} aria-label="Close the form"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[var(--soft)] text-[18px] leading-none transition-colors hover:bg-black/[0.08]">×</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
