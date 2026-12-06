"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const HASH_ALIASES: Record<string, string> = {
  "#philosophy": "#about",
  "#cafe-bar": "#locations",
};

function readNavOffset(): number {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--nav-offset")
    .trim();
  const parsed = parseFloat(raw);
  if (!Number.isNaN(parsed) && parsed > 0) return parsed;
  if (window.innerWidth >= 1024) return 170;
  if (window.innerWidth >= 768) return 150;
  return 104;
}

function getScrollTargetY(hash: string): number | HTMLElement | null {
  const normalized = HASH_ALIASES[hash] ?? hash;
  if (!normalized || !normalized.startsWith("#") || normalized.length < 2) {
    return null;
  }
  const section = document.querySelector(normalized) as HTMLElement | null;
  if (!section) return null;

  // Use layout top + container paddingTop (immune to Framer whileInView y-transforms
  // such as on #locations) so every section stops at the exact same --nav-offset.
  const container = section.querySelector(".max-w-7xl") as HTMLElement | null;
  if (container) {
    const padTop = parseFloat(getComputedStyle(container).paddingTop || "0") || 0;
    return container.getBoundingClientRect().top + window.scrollY + padTop;
  }

  return section;
}

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      duration: reducedMotion ? 0 : 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: !reducedMotion,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const scrollToHash = (hash: string, immediate = false) => {
      lenis.resize();
      const target = getScrollTargetY(hash);
      if (target === null) return false;

      const navOffset = readNavOffset();
      const destination =
        typeof target === "number" ? Math.max(0, target - navOffset) : target;

      lenis.scrollTo(destination, {
        offset: typeof target === "number" ? 0 : -navOffset,
        duration: immediate || reducedMotion ? 0 : 1.2,
        immediate: immediate || reducedMotion,
        force: true,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      return true;
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;
      // Mobile hamburger menu handles closing first, then triggers scroll via custom event
      if (anchor.dataset.mobileNav === "true") return;

      const href = anchor.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        if (scrollToHash(href)) {
          e.preventDefault();
          const canonical = HASH_ALIASES[href] ?? href;
          if (window.location.hash !== canonical) {
            window.history.replaceState(null, "", canonical);
          }
        }
      }
    };

    const handleCustomScroll = (e: Event) => {
      const custom = e as CustomEvent<{ href?: string; immediate?: boolean }>;
      const href = custom.detail?.href;
      if (href) {
        scrollToHash(href, Boolean(custom.detail?.immediate));
      }
    };

    const handleHashChange = () => {
      if (window.location.hash) {
        scrollToHash(window.location.hash);
      }
    };

    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("coffeeholic:scrollto", handleCustomScroll);
    window.addEventListener("hashchange", handleHashChange);

    // Handle initial load with URL hash (e.g. /#gallery) after fonts & layout settle
    let cancelled = false;
    const scrollInitialHash = async () => {
      const initialHash = window.location.hash;
      if (!initialHash || initialHash.length <= 1) return;

      const waitForLoad =
        document.readyState === "complete"
          ? Promise.resolve()
          : new Promise<void>((res) =>
              window.addEventListener("load", () => res(), { once: true })
            );

      await Promise.all([waitForLoad, document.fonts?.ready ?? Promise.resolve()]);
      if (cancelled) return;

      requestAnimationFrame(() => {
        if (!cancelled) {
          scrollToHash(initialHash);
        }
      });
    };

    scrollInitialHash();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("coffeeholic:scrollto", handleCustomScroll);
      window.removeEventListener("hashchange", handleHashChange);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}