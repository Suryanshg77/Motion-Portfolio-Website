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
        
        // Exact reference geometry matching
        const radiusX = 500;
        const radiusZ = 400; 
        const pitch = 200; // Y spacing per wrap
        
        // We want the spiral to spread out.
        // A spacing of 0.6 radians between cards gives a nice sweeping arc.
        const spacing = 0.6;
        
        // To keep the initial load centered on a specific card (index 3)
        // At progress=0, we want card 3 to have t=0.
        const getT = (i: number, prog: number) => {
          return prog + (i - 3) * spacing;
        };

        cardsRef.current.forEach((card, i) => {
          if (!card) return;
          
          const t = getT(i, scrollProgress + time);
          
          // Pure Cylinder Coordinates
          const x = Math.sin(t) * radiusX;
          const z = Math.cos(t) * radiusZ;
          
          // True helix: As t increases, Y increases.
          // This means cards to the right (t > 0) are LOWER.
          // Cards to the left (t < 0) are HIGHER.
          const y = t * pitch;
          
          const parallaxX = currentMouseX * 15;
          const parallaxY = currentMouseY * 15;

          const depth = (z + radiusZ) / (radiusZ * 2); // 0 (back) to 1 (front)
          
          const opacity = 0.3 + (depth * 0.7);
          const blur = Math.max(0, (1 - depth) * 12);

          // Faces outward tangentially
          const rotateY = t * (180 / Math.PI); 
          const rotateX = -5; // Subtle lean back
          const rotateZ = t * -2; // Very subtle banking along the curve

          card.style.transform = `translate3d(${x + parallaxX}px, ${y + parallaxY}px, ${z}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg)`;
          card.style.opacity = opacity.toString();
          card.style.filter = `blur(${blur}px)`;
          card.style.zIndex = Math.round(z + 1000).toString();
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
    <main className="min-h-screen w-full relative bg-[#0a0a0a] bg-grid flex items-center justify-center overflow-hidden">
      
      {/* Top Center Toggle */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] pointer-events-auto flex items-center gap-2 text-[10px] font-medium mix-blend-difference text-white bg-black/20 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10">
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
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="w-full h-screen perspective-container flex items-center justify-center relative"
          >
            {projects.map((project, i) => (
              <div
                key={project.slug}
                ref={el => { cardsRef.current[i] = el; }}
                className="absolute top-1/2 left-1/2 -ml-[120px] -mt-[85px] md:-ml-[150px] md:-mt-[110px] transform-style-3d will-change-transform"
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
                >
                  <div 
                    className="w-[240px] h-[170px] md:w-[300px] md:h-[220px] rounded-[24px] overflow-hidden shadow-2xl relative group bg-zinc-900 transition-colors duration-500"
                  >
                    {/* Rich Photographic Image */}
                    {project.image && (
                      <Image 
                        src={project.image} 
                        alt={project.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 240px, 300px"
                      />
                    )}
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px] z-20">
                      <p className="text-white text-xs font-medium tracking-widest uppercase">{project.title}</p>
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
