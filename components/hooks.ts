"use client";
import { useEffect, useRef, useCallback } from "react";

// ── Scroll animation hook ──────────────────────────────
export function useFadeUp() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ── Count-up hook ──────────────────────────────────────
export function useCountUp(target: number, duration = 1400) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  const start = useCallback(() => {
    if (started.current || !ref.current) return;
    started.current = true;
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (ref.current) ref.current.textContent = Math.round(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) start(); }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [start]);

  return ref;
}

// ── Navbar scroll shrink ───────────────────────────────
export function useNavbarScroll() {
  useEffect(() => {
    const nav = document.querySelector(".navbar");
    const handler = () => nav?.classList.toggle("scrolled", window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
}
