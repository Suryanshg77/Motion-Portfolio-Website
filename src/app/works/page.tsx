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

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId: number;
    let scrollOffset = 0;
    const ambientSpeed = prefersReducedMotion ? 0.0002 : 0.0006;

    // Smooth physics values
    let targetScroll = 0;
    let currentScroll = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleWheel = (e: WheelEvent) => {
      targetScroll += e.deltaY * 0.0032;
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
        targetScroll += deltaY * 0.005;
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        targetScroll += 0.35;
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        targetScroll -= 0.35;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousemove", handleMouseMove);

    const total = projects.length;
    const spacing = 0.52; // Spacing along continuous path parameter
    const L = total * spacing; // Total loop length

    const render = () => {
      if (!document.hidden) {
        // Interpolate scroll and subtle mouse parallax
        currentScroll += (targetScroll - currentScroll) * 0.08;
        targetScroll *= 0.94;
        currentMouseX += (targetMouseX - currentMouseX) * 0.05;
        currentMouseY += (targetMouseY - currentMouseY) * 0.05;

        // Advance continuous spiral
        scrollOffset += currentScroll + ambientSpeed;

        const isMobile = window.innerWidth < 768;
        // Viewport-aware scaling factor: allows large open spiral on desktop while fitting mobile screens
        const scaleFactor = isMobile 
          ? Math.min(1.0, window.innerWidth / 768) * 0.65
          : Math.min(1.25, Math.max(0.85, window.innerWidth / 1440));

        cardsRef.current.forEach((card, i) => {
          if (!card) return;

          // Continuous parameter along the open spiral
          const p = ((i * spacing + scrollOffset) % L + L) % L;
          const t = p + 0.2; // t ranges from 0.2 to ~9.56

          // Open Archimedean Spiral: r(t) = r0 + growth * t
          // The radius expands continuously across the card sequence, never closing into a ring!
          const r0x = 95 * scaleFactor;
          const r0y = 70 * scaleFactor;
          const growthX = 72 * scaleFactor;
          const growthY = 52 * scaleFactor;

          const rx = r0x + t * growthX;
          const ry = r0y + t * growthY;

          // Continuous progression angle
          const theta = -t * 0.85 + 6.20;

          // Spiral center offset positioned so focal cards are in the middle of the viewport
          const cx = -240 * scaleFactor;
          const cy = 10 * scaleFactor;

          // Full-screen open spiral coordinates
          const x = cx - Math.cos(theta) * rx;
          const y = cy + Math.sin(theta) * ry;

          // Focal region: only cards around t = 3.6 are in sharp focus (2-4 cards max)
          const focusT = 3.6;
          const distFromFocus = Math.abs(t - focusT);

          // 3D Depth progression
          const z = (180 - distFromFocus * 95) * scaleFactor;

          // Sharp focus: distFromFocus < 0.9 (approx 2–4 cards only)
          const isFocal = distFromFocus < 0.9;

          // Base opacity with progressive distance falloff
          let opacity = Math.max(0, Math.min(1, 1 - Math.max(0, distFromFocus - 0.9) * 0.2));

          // Seamless edge fade at the extreme boundaries (offscreen)
          const edgeFade = Math.min(1, Math.max(0, (t - 0.3) / 0.8)) * Math.min(1, Math.max(0, (9.3 - t) / 0.8));
          opacity = opacity * edgeFade;

          // Cinematic blur: focal cards are perfectly crisp (0 blur); distant cards blur progressively
          const blur = Math.max(0, Math.min(10, (distFromFocus - 0.9) * 2.5));

          // Natural perspective scale
          const depthScale = Math.max(0.68, Math.min(1.15, 1.12 - distFromFocus * 0.08));

          // Subtle parallax from cursor (tiny perspective effect only, no scrolling)
          const parallaxX = currentMouseX * 10;
          const parallaxY = currentMouseY * 10;

          // 3D rotations tangent to curve and facing center
          const rotY = Math.max(-28, Math.min(28, -(x / (550 * scaleFactor)) * 22));
          const rotX = Math.max(-24, Math.min(24, -(y / (350 * scaleFactor)) * 18 - 4));
          const rotZ = Math.sin(theta) * 5;

          const zIndex = Math.round(z + 1000);

          card.style.transform = `translate3d(${x + parallaxX}px, ${y + parallaxY}px, ${z}px) rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${depthScale})`;
          card.style.opacity = opacity.toString();
          card.style.filter = blur > 0.2 ? `blur(${blur}px)` : "none";
          card.style.zIndex = zIndex.toString();
          // Hide pointer events on deeply blurred/distant cards to prioritize focal cards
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

  // Card dimensions helper based on project aspect ratio
  const getCardSizeClass = (aspect?: string) => {
    switch (aspect) {
      case "featured":
        return "w-[170px] h-[115px] md:w-[230px] md:h-[155px]";
      case "portrait":
        return "w-[115px] h-[160px] md:w-[150px] md:h-[210px]";
      case "compact":
        return "w-[130px] h-[115px] md:w-[175px] md:h-[155px]";
      case "standard":
      default:
        return "w-[150px] h-[100px] md:w-[200px] md:h-[135px]";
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
                        sizes="(max-width: 768px) 170px, 230px"
                        priority={i < 8}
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
