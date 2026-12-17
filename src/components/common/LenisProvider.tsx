"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

const HASH_ALIASES: Record<string, string> = {
  "#philosophy": "#about",
  "#cafe-bar": "#locations",
};

function getHeaderHeight(): number {
  const header = document.querySelector("header");
  if (header) {
    const height = Math.round(header.getBoundingClientRect().height);
    if (height > 0) return height;
  }
  return window.innerWidth >= 1024 ? 82 : 64;
}

function resolveAnchorTarget(hash: string): HTMLElement | null {
  const normalized = HASH_ALIASES[hash] ?? hash;
  if (!normalized || !normalized.startsWith("#") || normalized.length < 2) {
    return null;
  }
  return document.querySelector(normalized) as HTMLElement | null;
}

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      lerp: reducedMotion ? 1 : 0.11,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: !reducedMotion,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.15,
    });

    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const scrollToHash = (hash: string, immediate = false) => {
      lenis.resize();
      const targetElement = resolveAnchorTarget(hash);
      if (!targetElement) return false;

      const navHeight = getHeaderHeight();
      // Pass numeric document Y rather than HTMLElement so Lenis does not
      // double-apply .anchor-target's CSS scroll-margin-top on top of offset.
      const targetY = Math.max(
        0,
        targetElement.getBoundingClientRect().top + window.scrollY - (navHeight + 40)
      );

      lenis.scrollTo(targetY, {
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
      // Mobile hamburger menu closes first before triggering deferred scroll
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

    const handleScrollLock = (e: Event) => {
      const locked = Boolean((e as CustomEvent<{ locked?: boolean }>).detail?.locked);
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("coffeeholic:scrollto", handleCustomScroll);
    window.addEventListener("coffeeholic:scrolllock", handleScrollLock);
    window.addEventListener("hashchange", handleHashChange);

    // Handle direct page load with a URL hash (e.g. /#gallery) after fonts & images finish loading
    let cancelled = false;
    const scrollInitialHash = async () => {
      const initialHash = window.location.hash;
      if (!initialHash || initialHash.length <= 1) return;

      const waitForWindowLoad =
        document.readyState === "complete"
          ? Promise.resolve()
          : new Promise<void>((res) =>
            window.addEventListener("load", () => res(), { once: true })
          );

      const waitForImages = Promise.all(
        Array.from(document.images)
          .filter((img) => !img.complete && img.loading !== "lazy")
          .map(
            (img) =>
              new Promise<void>((res) => {
                img.addEventListener("load", () => res(), { once: true });
                img.addEventListener("error", () => res(), { once: true });
              })
          )
      );

      await Promise.all([
        waitForWindowLoad,
        waitForImages,
        document.fonts?.ready ?? Promise.resolve(),
      ]);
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
      window.removeEventListener("coffeeholic:scrolllock", handleScrollLock);
      window.removeEventListener("hashchange", handleHashChange);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}