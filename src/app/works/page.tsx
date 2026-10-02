"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/projects";
import { useState, useEffect, useRef } from "react";

export default function Works() {
  const [view, setView] = useState<"spiral" | "list">("spiral");
  const spiralRef = useRef<HTMLDivElement>(null);
  
  // Setup continuous rotation
  useEffect(() => {
    if (view !== "spiral") return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId: number;
    let rotation = 0;
    // Lower speed if reduced motion is requested
    const speed = prefersReducedMotion ? 0.01 : 0.05;

    const render = () => {
      // Pause animation if tab is hidden
      if (!document.hidden) {
        rotation -= speed;
        if (spiralRef.current) {
          spiralRef.current.style.transform = `rotateY(${rotation}deg)`;
          
          const cards = spiralRef.current.querySelectorAll('.spiral-card') as NodeListOf<HTMLElement>;
          cards.forEach(card => {
            card.style.transform = `rotateY(${-rotation}deg)`;
          });
        }
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [view]);

  return (
    <main className="min-h-screen w-full relative bg-[#0a0a0a] bg-grid flex items-center justify-center overflow-hidden">
      
      {/* Top Center Toggle */}
      <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[60] pointer-events-auto flex items-center gap-4 text-sm font-medium mix-blend-difference text-white bg-black/20 px-4 py-2 rounded-full backdrop-blur-md border border-white/10">
        <button 
          onClick={() => setView("spiral")}
          className={`transition-colors ${view === "spiral" ? "text-white" : "text-white/40 hover:text-white"}`}
          data-cursor="true"
        >
          spiral
        </button>
        <span className="text-[10px] text-white/30">●</span>
        <button 
          onClick={() => setView("list")}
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
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="w-full h-screen perspective-container flex items-center justify-center relative"
          >
            {/* The rotating container */}
            <div 
              ref={spiralRef} 
              className="relative w-full h-full flex items-center justify-center transform-style-3d"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {projects.map((project, i) => {
                const total = projects.length;
                const angle = (i / total) * Math.PI * 2;
                const radius = 350; // Distance from center
                
                // Position on circle in X and Z
                const x = Math.sin(angle) * radius;
                const z = Math.cos(angle) * radius;
                // Stagger Y position to create a spiral
                const y = (i - total / 2) * 40;

                return (
                  <div
                    key={project.slug}
                    className="absolute top-1/2 left-1/2 -ml-[120px] -mt-[80px] md:-ml-[160px] md:-mt-[112px] transform-style-3d"
                    style={{
                      transform: `translate3d(${x}px, ${y}px, ${z}px)`,
                      transformStyle: 'preserve-3d'
                    }}
                  >
                    <div className="spiral-card w-[240px] h-[160px] md:w-[320px] md:h-[224px] origin-center transition-transform duration-300">
                      <Link href={`/works/${project.slug}`} data-cursor={project.title}>
                        <div 
                          className="w-full h-full rounded-2xl overflow-hidden shadow-2xl relative group bg-zinc-900 border border-white/5 hover:border-white/40 transition-colors duration-500"
                        >
                          <div className="absolute inset-0 bg-gradient-to-br z-10" style={{ backgroundImage: `linear-gradient(135deg, ${project.color}33, transparent)` }} />
                          <div className="absolute inset-0 opacity-40 mix-blend-overlay z-0"
                               style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
                          
                          {/* Unique abstract visual per project */}
                          <div className="absolute inset-0 flex items-center justify-center z-20 overflow-hidden">
                             {i % 3 === 0 && <div className="w-24 h-24 rounded-full mix-blend-screen animate-[pulse_4s_ease-in-out_infinite]" style={{ backgroundColor: project.color }} />}
                             {i % 3 === 1 && <div className="w-full h-10 -rotate-45 scale-150 mix-blend-screen" style={{ backgroundColor: project.color }} />}
                             {i % 3 === 2 && <div className="w-32 h-32 border-4 rounded-lg rotate-12 mix-blend-screen" style={{ borderColor: project.color }} />}
                             
                             {/* Hover Image Overlay */}
                             <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                               <p className="text-white text-sm font-medium tracking-widest uppercase">{project.title}</p>
                             </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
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
