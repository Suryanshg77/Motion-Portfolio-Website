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
      // Clamped limits to comfortably navigate all 10 cards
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

    // Mouse movement ONLY controls cursor & subtle sub-pixel parallax (NEVER scrolls page)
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
        // Smooth physics damping
        currentScroll += (targetScroll - currentScroll) * 0.08;
        scroll = currentScroll;

        currentMouseX += (targetMouseX - currentMouseX) * 0.05;
        currentMouseY += (targetMouseY - currentMouseY) * 0.05;

        const isMobile = window.innerWidth < 768;
        const scaleFactor = isMobile ? 0.68 : 1.0;

        // 3D Cylinder Helix geometry constants — tuned for tighter spacing and continuous connection
        const pitch = 68 * scaleFactor; // Tighter vertical progress per card (reduced by 20% for continuous overlap)
        const angularStep = 0.78; // Tighter angular progression (~45 deg per card for cohesive ribbon flow)
        const rx = 245 * scaleFactor; // Cylinder horizontal radius
        const rz = 155 * scaleFactor; // Cylinder depth radius

        cardsRef.current.forEach((card, i) => {
          if (!card) return;

          // Continuous vertical index relative to focal center
          const t = i - (4.2 + scroll);

          // 1. y progresses continuously and monotonically downwards
          const y = t * pitch;

          // 2. theta progresses along anticlockwise vertical helix
          // Landmarks: UPPER-RIGHT -> LEFT -> CENTRE -> RIGHT -> CENTRE -> LEFT -> CONTINUE
          const theta = t * angularStep + 0.25;

          // 3. Cylinder coordinates (x, z)
          const x = Math.sin(theta) * rx;
          const z = Math.cos(theta) * rz;

          // 4. Tangent cylindrical facing rotation (rotateY)
          // Cards facing the viewer (z > 0, x near 0) appear broad and flat
          // Cards rotating away appear progressively narrower as if turning around cylinder
          const rawRotY = -(theta * (180 / Math.PI));
          const normRotY = ((rawRotY + 180) % 360 + 360) % 360 - 180;
          // Clamp so card artwork always remains recognizable
          const rotY = Math.max(-58, Math.min(58, normRotY));

          // 5. Vertical perspective tilt (rotateX)
          const rotX = Math.max(-18, Math.min(18, -(y / (400 * scaleFactor)) * 14 - 3));

          // 6. Subtle helix banking (rotateZ)
          const rotZ = Math.sin(theta) * 4;

          // 7. Focal depth calculation: only 2–4 cards near focal center are razor-sharp
          const distFromFocus = Math.abs(t);
          const isFocal = distFromFocus < 1.1;

          // Progressive atmospheric blur: focal cards are 0px blur; distant cards blur progressively
          const blur = Math.max(0, Math.min(8, (distFromFocus - 0.8) * 2.5));

          // Opacity falloff
          const opacity = Math.max(0.12, Math.min(1, 1 - Math.max(0, distFromFocus - 0.9) * 0.22));

          // Perspective depth scaling — exactly 10% smaller (* 0.9)
          const depthScale = Math.max(0.65, Math.min(1.05, (1.08 + (z / (800 * scaleFactor)) - distFromFocus * 0.05) * 0.9));

          // Subtle cursor parallax
          const parallaxX = currentMouseX * 8;
          const parallaxY = currentMouseY * 8;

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
