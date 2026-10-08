"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/projects";
import { useState, useEffect, useRef } from "react";
import { useSound } from "@/context/SoundContext";

export default function Works() {
  const [view, setView] = useState<"spiral" | "list">("spiral");
  const { playSound } = useSound();
  
  // Refs for animation physics
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const scrollY = useRef(0);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  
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
    let time = 0;
    const baseSpeed = prefersReducedMotion ? 0.0005 : 0.0015;

    // Smooth physics values
    let targetScroll = 0;
    let currentScroll = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleWheel = (e: WheelEvent) => {
      // Amplify scroll delta for stronger interaction
      targetScroll += e.deltaY * 0.005;
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse to -1 to 1
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("mousemove", handleMouseMove);

    const render = () => {
      if (!document.hidden) {
        // Interpolate physics with inertia
        currentScroll += (targetScroll - currentScroll) * 0.08;
        currentMouseX += (targetMouseX - currentMouseX) * 0.05;
        currentMouseY += (targetMouseY - currentMouseY) * 0.05;

        // Auto rotation + scroll influence
        time += baseSpeed + (currentScroll * 0.01);
        
        // Friction on scroll (slowly settles back to ambient speed)
        targetScroll *= 0.95;

        const total = projects.length;
        const radius = 450; // Larger radius for more dramatic depth like the reference
        
        cardsRef.current.forEach((card, i) => {
          if (!card) return;
          
          // Wind the spiral a bit tighter
          const angle = (i / total) * Math.PI * 3 + time;
          
          // Core 3D Spiral Math
          const x = Math.sin(angle) * radius;
          const z = Math.cos(angle) * radius;
          // Stagger Y position to form a loose ribbon
          const y = (i - total / 2) * 80;
          
          // Parallax for perspective ONLY, does not scroll the list
          const parallaxX = currentMouseX * 50;
          const parallaxY = currentMouseY * 50;

          // Depth of field calculation
          const depth = (z + radius) / (radius * 2); 
          const scale = 0.6 + (depth * 0.8); // More dramatic scaling (0.6 to 1.4)
          const opacity = 0.15 + (depth * 0.85);
          const blur = Math.max(0, (1 - depth) * 15);

          // Advanced Rotations to match reference
          const rotateY = (angle * 180) / Math.PI; // Keeps cards facing outward/inward along the curve
          // Deterministic organic tilt
          const rotateX = (i % 2 === 0 ? 15 : -15) + Math.sin(angle) * 10;
          const rotateZ = (i % 3 === 0 ? -8 : i % 2 === 0 ? 8 : -4);

          card.style.transform = `translate3d(${x + parallaxX}px, ${y + parallaxY}px, ${z}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg) scale(${scale})`;
          card.style.opacity = opacity.toString();
          card.style.filter = `blur(${blur}px)`;
          card.style.zIndex = Math.round(depth * 100).toString();
        });
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [view]);

  return (
    <main className="min-h-screen w-full relative bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
      
      {/* Top Center Toggle */}
      <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[60] pointer-events-auto flex items-center gap-3 text-xs font-medium mix-blend-difference text-white bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10">
        <button 
          onClick={() => handleViewChange("spiral")}
          onMouseEnter={() => playSound("hover")}
          className={`transition-colors ${view === "spiral" ? "text-white" : "text-white/40 hover:text-white"}`}
          data-cursor="true"
        >
          spiral
        </button>
        <span className="text-[8px] text-white/30">●</span>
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
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="w-full h-screen perspective-container flex items-center justify-center relative"
          >
            {projects.map((project, i) => (
              <div
                key={project.slug}
                ref={el => { cardsRef.current[i] = el; }}
                className="absolute top-1/2 left-1/2 -ml-[120px] -mt-[80px] md:-ml-[160px] md:-mt-[112px] transform-style-3d will-change-transform"
                style={{
                  transformStyle: 'preserve-3d',
                  opacity: 0 // hidden before JS physics loop kicks in
                }}
              >
                <Link 
                  href={`/works/${project.slug}`} 
                  data-cursor={project.title}
                  onMouseEnter={() => playSound("hover")}
                  onClick={() => playSound("projectOpen")}
                >
                  <div 
                    className="w-[240px] h-[160px] md:w-[320px] md:h-[224px] rounded-2xl overflow-hidden shadow-2xl relative group bg-zinc-900 border border-white/5 hover:border-white/40 transition-colors duration-500"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br z-10" style={{ backgroundImage: `linear-gradient(135deg, ${project.color}33, transparent)` }} />
                    <div className="absolute inset-0 opacity-40 mix-blend-overlay z-0"
                         style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
                    
                    {/* Unique abstract visual per project */}
                    <div className="absolute inset-0 flex items-center justify-center z-20 overflow-hidden">
                       {i % 3 === 0 && <div className="w-24 h-24 rounded-full mix-blend-screen animate-[pulse_4s_ease-in-out_infinite]" style={{ backgroundColor: project.color }} />}
                       {i % 3 === 1 && <div className="w-full h-10 -rotate-45 scale-150 mix-blend-screen" style={{ backgroundColor: project.color }} />}
                       {i % 3 === 2 && <div className="w-32 h-32 border-4 rounded-lg rotate-12 mix-blend-screen" style={{ borderColor: project.color }} />}
                       
                       {/* Hover Overlay */}
                       <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                         <p className="text-white text-sm font-medium tracking-widest uppercase">{project.title}</p>
                       </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list-view"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="w-full min-h-screen pt-40 pb-20 px-6 md:px-10 lg:px-20 z-10"
          >
            <div className="max-w-6xl mx-auto flex flex-col">
              {projects.map((project, i) => (
                <Link 
                  key={project.slug}
                  href={`/works/${project.slug}`}
                  className="group block border-b border-white/10 py-10 md:py-16 hover:border-white/40 transition-colors relative"
                  data-cursor={project.title}
                  onMouseEnter={() => playSound("hover")}
                  onClick={() => playSound("projectOpen")}
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
                    <div className="flex items-center gap-6 md:gap-12">
                      <span className="text-xs md:text-sm font-mono text-white/40 group-hover:text-white transition-colors">
                        {project.id}
                      </span>
                      <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter group-hover:pl-4 md:group-hover:pl-8 transition-all duration-500 ease-out">
                        {project.title}
                      </h2>
                    </div>
                    
                    <div className="flex md:flex-col items-end gap-2 md:gap-1 pl-12 md:pl-0">
                      <span className="text-xs uppercase tracking-widest text-white/60">{project.category}</span>
                      <span className="text-xs font-mono text-white/40">{project.year}</span>
                    </div>
                  </div>
                  
                  {/* Hover background effect */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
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
