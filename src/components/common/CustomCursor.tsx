"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("[data-no-cursor]") ||
        target?.closest("button") ||
        target?.closest("h1, h2, h3, h4, h5, h6, p")
      ) {
        setIsHovered(false);
        setIsVisible(false);
        return;
      }

      if (target?.closest("[data-cursor-hover]")) {
        setIsHovered(true);
        setIsVisible(true);
      } else {
        setIsHovered(false);
        setIsVisible(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsHovered(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (!isVisible || !isHovered) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[59] rounded-full border border-[#8A5330]/60 bg-[#C98A4B]/10"
      animate={{
        x: mousePosition.x - 20,
        y: mousePosition.y - 20,
        width: 40,
        height: 40,
      }}
      transition={{ type: "spring", damping: 26, stiffness: 280, mass: 0.3 }}
    />
  );
}
