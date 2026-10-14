"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import { useState, useEffect, useRef } from "react";
import { useSound } from "@/context/SoundContext";

// Virtual slots for the spiral: repeats the 10 curated projects across an infinite continuous helix
const SPIRAL_SLOTS_COUNT = 20;
const spiralSlots = Array.from({ length: SPIRAL_SLOTS_COUNT }, (_, k) => ({
  slotIndex: k,
  project: projects[k % projects.length],
}));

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

    // Continuous automatic motion parameters: doubled speed (0.0024 per normalized 60fps frame)
    let autoProgress = 0;
    const ambientSpeed = prefersReducedMotion ? 0.0006 : 0.0024;

    // Low-pass filtered delta time: removes high-frequency OS timer jitter while adapting to refresh rate (60Hz, 120Hz, 144Hz)
    let smoothedDt = 1.0;
    let lastTime = performance.now();

    // User scroll parameters (coexists seamlessly with auto-motion)
    let userScroll = 0;
    let targetUserScroll = 0;

    // Cursor parallax parameters
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    // Wheel & trackpad scroll handler
    const handleWheel = (e: WheelEvent) => {
      targetUserScroll += e.deltaY * 0.0022;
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
        targetUserScroll += deltaY * 0.004;
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        targetUserScroll += 0.5;
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        targetUserScroll -= 0.5;
      }
    };

    // Mouse movement ONLY controls cursor & subtle sub-pixel parallax (NEVER scrolls page)
    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const handleVisibilityChange = () => {
      lastTime = performance.now();
      smoothedDt = 1.0;
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const totalSlots = spiralSlots.length; // 20 virtual slots seamlessly looping 10 projects

    const render = (time: number) => {
      if (!document.hidden) {
        // Delta time normalization with low-pass filter: perfectly steady subpixel progression
        const deltaMs = Math.min(time - lastTime, 100);
        lastTime = time;
        const rawDt = deltaMs / 16.6667;
        smoothedDt += (rawDt - smoothedDt) * 0.08;

        // Continuous auto-motion advances with rock-solid, jitter-free progression
        autoProgress += ambientSpeed * smoothedDt;

        // User scroll smoothly interpolates
        userScroll += (targetUserScroll - userScroll) * 0.08;

        // Keep autoProgress in a clean numerical window without affecting modulo position
        if (autoProgress > 20000) {
          autoProgress %= totalSlots;
        } else if (autoProgress < -20000) {
          autoProgress = (autoProgress % totalSlots) + totalSlots;
        }

        // Combined progress: auto-motion and user scroll coexist smoothly without jumps
        const totalProgress = autoProgress + userScroll;

        currentMouseX += (targetMouseX - currentMouseX) * 0.05;
        currentMouseY += (targetMouseY - currentMouseY) * 0.05;

        const isMobile = window.innerWidth < 768;
        const scaleFactor = isMobile ? 0.68 : 1.0;

        // 3D Cylinder Helix geometry constants
        const pitch = 72 * scaleFactor; // Vertical progress per card step (monotonic downwards)
        const angularStep = 0.78; // Anticlockwise angular progression (~45 degrees per card)
        const rx = 245 * scaleFactor; // Cylinder horizontal radius
        const rz = 155 * scaleFactor; // Cylinder depth radius

        const parallaxX = currentMouseX * 8;
        const parallaxY = currentMouseY * 8;

        cardsRef.current.forEach((card, k) => {
          if (!card) return;

          // Continuous helix mapping: all virtual slots cycle seamlessly along the same 3D path
          const u = ((k - totalProgress) % totalSlots + totalSlots) % totalSlots;
          // Centered around 0: t ranges smoothly from -10 to +10
          const t = u - (totalSlots / 2);

          // 1. y progresses continuously and monotonically downwards
          const y = t * pitch;

          // 2. theta progresses along anticlockwise vertical helix
          // Landmarks: UPPER-RIGHT -> LEFT -> CENTRE -> RIGHT -> CENTRE -> LEFT -> CONTINUE
          const theta = t * angularStep + 0.25;

          // 3. Cylinder coordinates (x, z)
          const x = Math.sin(theta) * rx;
          const z = Math.cos(theta) * rz;

          // 4. Tangent cylindrical facing rotation (rotateY)
          const rawRotY = -(theta * (180 / Math.PI));
          const normRotY = ((rawRotY + 180) % 360 + 360) % 360 - 180;
          const rotY = Math.max(-58, Math.min(58, normRotY));

          // 5. Vertical perspective tilt (rotateX)
          const rotX = Math.max(-18, Math.min(18, -(y / (400 * scaleFactor)) * 14 - 3));

          // 6. Subtle helix banking (rotateZ)
          const rotZ = Math.sin(theta) * 4;

          // 7. Focal depth calculation: 2–4 cards near center-front are razor-sharp
          const distFromFocus = Math.abs(t);
          const isFocal = distFromFocus < 1.2;

          // Opacity calculation: all visible cards remain crisp, smooth fade only at offscreen boundary
          let opacity = distFromFocus < 1.2 ? 1.0 : Math.max(0.45, 1.0 - (distFromFocus - 1.2) * 0.16);
          const edgeFade = Math.max(0, Math.min(1, (9.2 - Math.abs(t)) / 2.2));
          opacity = opacity * edgeFade;

          // Perspective depth scaling — exactly 10% smaller (* 0.9)
          const depthScale = Math.max(0.68, Math.min(1.05, (1.08 + (z / (800 * scaleFactor)) - distFromFocus * 0.04) * 0.9));

          // 1. High-precision GPU hardware-accelerated transform (short numbers for fast parsing)
          card.style.transform = `translate3d(${(x + parallaxX).toFixed(2)}px, ${(y + parallaxY).toFixed(2)}px, ${z.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${depthScale.toFixed(3)})`;

          // 2. Opacity: update only when value changes to prevent layout/paint thrashing
          const opStr = opacity.toFixed(2);
          if (card.dataset.op !== opStr) {
            card.dataset.op = opStr;
            card.style.opacity = opStr;
          }

          // 3. Filter: Quantized blur updated only on threshold change (eliminates continuous software-rasterization)
          const blurVal = distFromFocus < 1.2 ? 0 : Math.min(4, Math.round((distFromFocus - 1.2) * 1.2));
          const blurStr = blurVal > 0 ? `blur(${blurVal}px)` : "none";
          if (card.dataset.blur !== blurStr) {
            card.dataset.blur = blurStr;
            card.style.filter = blurStr;
          }

          // 4. Pointer events: only toggle when focal state flips
          const peStr = isFocal ? "auto" : "none";
          if (card.dataset.pe !== peStr) {
            card.dataset.pe = peStr;
            card.style.pointerEvents = peStr;
          }

          // 5. Visibility: hide offscreen transparent cards to free compositor bandwidth
          const visStr = opacity > 0.01 ? "visible" : "hidden";
          if (card.dataset.vis !== visStr) {
            card.dataset.vis = visStr;
            card.style.visibility = visStr;
          }
        });
      } else {
        lastTime = time;
      }
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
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
        return "w-[190px] h-[130px] md:w-[250px] md:h-[165px]";
      case "portrait":
        return "w-[130px] h-[180px] md:w-[165px] md:h-[225px]";
      case "compact":
        return "w-[145px] h-[130px] md:w-[190px] md:h-[165px]";
      case "standard":
      default:
        return "w-[170px] h-[115px] md:w-[220px] md:h-[145px]";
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
            style={{ perspective: "1100px", transformStyle: "preserve-3d" }}
          >
            {spiralSlots.map(({ slotIndex, project }) => (
              <div
                key={`spiral-slot-${slotIndex}`}
                ref={el => { cardsRef.current[slotIndex] = el; }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform-style-3d will-change-transform"
                style={{
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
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
                    className={`${getCardSizeClass(project.aspect)} rounded-2xl overflow-hidden shadow-2xl shadow-black/85 border border-white/10 relative group bg-zinc-900 transition-shadow duration-300`}
                  >
                    {/* Rich Photographic / Visual Thumbnail */}
                    {project.image && (
                      <Image 
                        src={project.image} 
                        alt={project.title} 
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 190px, 250px"
                        priority={slotIndex >= 8 && slotIndex <= 12}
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
