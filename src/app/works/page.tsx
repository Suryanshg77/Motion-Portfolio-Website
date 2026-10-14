"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import { useState, useEffect, useRef } from "react";
import { useSound } from "@/context/SoundContext";

export default function Works() {
  const [view, setView] = useState<"spiral" | "list">("spiral");
  const { playSound } = useSound();
  
  // Refs for animation physics
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  
  const handleViewChange = (newView: "spiral" | "list") => {
    if (view !== newView) {
      playSound("click");
      setView(newView);
    }
  };

  useEffect(() => {
    if (view !== "spiral") return;

    let animationFrameId: number;
    let scroll = 0;
    let targetScroll = 0;
    let currentScroll = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    // Wheel & trackpad scroll handler: advances vertical flow monotonically
    const handleWheel = (e: WheelEvent) => {
      targetScroll += e.deltaY * 0.0022;
      // Clamp with slight overshoot margin so cards never get lost
      if (targetScroll < -4.2) targetScroll = -4.2;
      if (targetScroll > 4.2) targetScroll = 4.2;
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const deltaY = touchStartY - e.touches[0].clientY;
        touchStartY = e.touches[0].clientY;
        targetScroll += deltaY * 0.004;
        if (targetScroll < -4.2) targetScroll = -4.2;
        if (targetScroll > 4.2) targetScroll = 4.2;
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        targetScroll = Math.min(4.2, targetScroll + 0.6);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        targetScroll = Math.max(-4.2, targetScroll - 0.6);
      }
    };

    // Mouse movement only controls cursor & subtle sub-pixel parallax (NEVER scrolls page)
    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousemove", handleMouseMove);

    const render = () => {
      if (!document.hidden) {
        // Interpolate physics with smooth damping
        currentScroll += (targetScroll - currentScroll) * 0.08;
        scroll = currentScroll;

        currentMouseX += (targetMouseX - currentMouseX) * 0.05;
        currentMouseY += (targetMouseY - currentMouseY) * 0.05;

        const isMobile = window.innerWidth < 768;
        const scaleFactor = isMobile ? 0.65 : 1.0;

        // Geometry settings for continuous vertical spiral
        const pitch = 95 * scaleFactor; // Vertical progress per card step (monotonic down)
        const radStep = 0.68; // Angular step coiling around vertical axis
        const baseRx = 240 * scaleFactor;
        const baseRz = 160 * scaleFactor;

        cardsRef.current.forEach((card, i) => {
          if (!card) return;

          // Continuous vertical index relative to focal center
          const effectiveIndex = i - (4.5 + scroll);

          // 1. Monotonic Vertical Progression (y advances strictly from top to bottom)
          const y = effectiveIndex * pitch;

          // 2. Continuous Angle coiling around the vertical axis
          const theta = effectiveIndex * radStep + 0.35;

          // 3. Radius expands gradually towards the bottom
          const rx = baseRx + Math.max(0, effectiveIndex) * (20 * scaleFactor);
          const rz = baseRz;

          // 4. Horizontal oscillation around vertical axis
          const x = Math.sin(theta) * rx - (20 * scaleFactor);

          // 5. 3D depth oscillation (swings towards and away from camera)
          const z = Math.cos(theta) * rz;

          // Focal calculation: only 2–4 cards near the focal center are sharp
          const distFromFocus = Math.abs(effectiveIndex);
          const isFocal = distFromFocus < 1.1;

          // Progressive atmospheric blur: focal cards are razor-sharp (0px blur)
          const blur = Math.max(0, Math.min(8, (distFromFocus - 0.8) * 2.5));

          // Opacity falloff: distant cards recede naturally
          const opacity = Math.max(0.08, Math.min(1, 1 - Math.max(0, distFromFocus - 0.9) * 0.25));

          // Perspective scaling
          const depthScale = Math.max(0.72, Math.min(1.15, 1.12 - distFromFocus * 0.08));

          // Subtle cursor parallax
          const parallaxX = currentMouseX * 8;
          const parallaxY = currentMouseY * 8;

          // 3D rotations tangent to the vertical helix
          const rotY = Math.max(-26, Math.min(26, -(x / (300 * scaleFactor)) * 20));
          const rotX = Math.max(-24, Math.min(24, -(y / (400 * scaleFactor)) * 16 - 3));
          const rotZ = Math.sin(theta) * 4;

          const zIndex = Math.round(z + 1000);

          card.style.transform = `translate3d(${x + parallaxX}px, ${y + parallaxY}px, ${z}px) rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${depthScale})`;
          card.style.opacity = opacity.toString();
          card.style.filter = blur > 0.2 ? `blur(${blur}px)` : "none";
          card.style.zIndex = zIndex.toString();
          card.style.pointerEvents = isFocal ? "auto" : "none";
        });
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [view]);

  // Moderate card dimensions helper
  const getCardSizeClass = (aspect?: string) => {
    switch (aspect) {
      case "featured":
        return "w-[180px] h-[125px] md:w-[245px] md:h-[160px]";
      case "portrait":
        return "w-[125px] h-[175px] md:w-[160px] md:h-[220px]";
      case "compact":
        return "w-[140px] h-[125px] md:w-[185px] md:h-[160px]";
      case "standard":
      default:
        return "w-[160px] h-[110px] md:w-[210px] md:h-[140px]";
    }
  };

  return (
    <main className="min-h-screen w-full relative bg-[#0a0a0a] bg-grid flex items-center justify-center overflow-hidden">
      
      {/* Top Center View Toggle */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] pointer-events-auto flex items-center gap-2 text-[10px] font-medium mix-blend-difference text-white bg-black/25 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10 shadow-lg">
        <button 
          onClick={() => handleViewChange("spiral")}
          onMouseEnter={() => playSound("hover")}
          className={`transition-colors ${view === "spiral" ? "text-white" : "text-white/40 hover:text-white"}`}
          data-cursor="true"
        >
          spiral
        </button>
        <span className="text-[6px] text-white/30">●</span>
        <button 
          onClick={() => handleViewChange("list")}
          onMouseEnter={() => playSound("hover")}
          className={`transition-colors ${view === "list" ? "text-white" : "text-white/40 hover:text-white"}`}
          data-cursor="true"
        >
          list
        </button>
      </div>

      <AnimatePresence mode="wait">
        {view === "spiral" ? (
          <motion.div
            key="spiral-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="w-full h-screen perspective-container flex items-center justify-center relative select-none"
          >
            {projects.map((project, i) => (
              <div
                key={project.slug}
                ref={el => { cardsRef.current[i] = el; }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform-style-3d will-change-transform"
                style={{
                  transformStyle: 'preserve-3d',
                  opacity: 0
                }}
              >
                <Link 
                  href={`/works/${project.slug}`} 
                  data-cursor={project.title}
                  onMouseEnter={() => playSound("hover")}
                  onClick={() => playSound("projectOpen")}
                  className="block"
                >
                  <div 
                    className={`${getCardSizeClass(project.aspect)} rounded-xl md:rounded-2xl overflow-hidden shadow-xl shadow-black/80 border border-white/5 relative group bg-zinc-900 transition-shadow duration-300`}
                  >
                    {/* Rich Photographic / Visual Thumbnail */}
                    {project.image && (
                      <Image 
                        src={project.image} 
                        alt={project.title} 
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 180px, 245px"
                        priority={i >= 3 && i <= 6}
                      />
                    )}
                    
                    {/* Hover Editorial Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2.5 md:p-3 flex flex-col justify-end z-20">
                      <p className="text-white text-[10px] md:text-xs font-semibold tracking-wider uppercase drop-shadow">
                        {project.title}
                      </p>
                      <p className="text-white/60 text-[8px] md:text-[9px] uppercase tracking-wider mt-0.5">
                        {project.category}
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list-view"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="w-full min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-24 z-10"
          >
            <div className="max-w-5xl mx-auto flex flex-col">
              {projects.map((project, i) => (
                <Link 
                  key={project.slug}
                  href={`/works/${project.slug}`}
                  className="group block border-b border-white/10 py-6 md:py-8 hover:border-white/40 transition-colors relative"
                  data-cursor={project.title}
                  onMouseEnter={() => playSound("hover")}
                  onClick={() => playSound("projectOpen")}
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 relative z-10">
                    <div className="flex items-center gap-4 md:gap-8">
                      <span className="text-[11px] md:text-xs font-mono text-white/35 group-hover:text-white transition-colors w-6">
                        {project.id}
                      </span>
                      <h2 className="text-xl md:text-3xl lg:text-4xl font-bold tracking-tight group-hover:pl-2 md:group-hover:pl-4 transition-all duration-300 ease-out">
                        {project.title}
                      </h2>
                    </div>
                    
                    <div className="flex items-center gap-6 self-end md:self-auto">
                      {/* Thumbnail Preview on Hover */}
                      <div className="hidden md:block w-14 h-9 rounded overflow-hidden relative opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/10 shadow-lg">
                        <Image 
                          src={project.image} 
                          alt={project.title} 
                          fill 
                          className="object-cover" 
                          sizes="60px"
                        />
                      </div>
                      <div className="flex items-center gap-4 text-right">
                        <span className="text-[11px] md:text-xs uppercase tracking-wider text-white/55">
                          {project.category}
                        </span>
                        <span className="text-[11px] md:text-xs font-mono text-white/35">
                          {project.year}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Subtle hover gradient wash */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none rounded"
                    style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
                  />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
