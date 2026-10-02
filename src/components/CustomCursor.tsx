"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { usePathname } from "next/navigation";

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isHidden, setIsHidden] = useState(true);
  
  const pathname = usePathname();
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 35, stiffness: 400, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    
    setIsHidden(false);

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      // Look for data-cursor attribute under the mouse
      const target = e.target as HTMLElement;
      const cursorEl = target.closest('[data-cursor]');
      
      if (cursorEl) {
        setIsHovered(true);
        const text = cursorEl.getAttribute('data-cursor');
        if (text && text !== "true") {
          setCursorText(text);
        } else {
          setCursorText("");
        }
      } else if (target.closest('a, button, input, [role="button"]')) {
        setIsHovered(true);
        setCursorText("");
      } else {
        setIsHovered(false);
        setCursorText("");
      }
    };

    const handleMouseLeave = () => setIsHidden(true);
    const handleMouseEnter = () => setIsHidden(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY, pathname]);

  if (isHidden) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[10000] flex items-center justify-center mix-blend-difference"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.div
        animate={{
          width: cursorText ? "auto" : isHovered ? 48 : 12,
          height: cursorText ? "auto" : isHovered ? 48 : 12,
          padding: cursorText ? "8px 16px" : "0px",
          backgroundColor: cursorText ? "#1ee389" : "rgba(255,255,255,1)",
          borderRadius: cursorText ? "9999px" : "50%",
          scale: 1,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="flex items-center justify-center whitespace-nowrap overflow-hidden text-black font-medium tracking-tight text-sm mix-blend-normal"
        style={{
          mixBlendMode: cursorText ? "normal" : "difference",
          backgroundColor: cursorText ? "#1ee389" : "#fff",
        }}
      >
        {cursorText && <span>{cursorText}</span>}
      </motion.div>
    </motion.div>
  );
}
