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
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("button") ||
        target?.closest("a") ||
        target?.closest("[data-cursor-hover]") ||
        target?.tagName === "INPUT" ||
        target?.tagName === "SELECT" ||
        target?.tagName === "TEXTAREA"
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[60]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovered ? 1.8 : 1,
        }}
        transition={{ type: "spring", damping: 32, stiffness: 380, mass: 0.12 }}
      >
        <div className="w-2 h-2 rounded-full bg-[#B8743A] shadow-[0_0_8px_rgba(184,116,58,0.45)]" />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[59] rounded-full border"
        animate={{
          x: mousePosition.x - (isHovered ? 24 : 15),
          y: mousePosition.y - (isHovered ? 24 : 15),
          width: isHovered ? 48 : 30,
          height: isHovered ? 48 : 30,
          borderColor: isHovered ? "rgba(184, 116, 58, 0.75)" : "rgba(43, 27, 18, 0.25)",
          backgroundColor: isHovered ? "rgba(184, 116, 58, 0.08)" : "rgba(184, 116, 58, 0)",
        }}
        transition={{ type: "spring", damping: 24, stiffness: 220, mass: 0.45 }}
      />
    </>
  );
}
