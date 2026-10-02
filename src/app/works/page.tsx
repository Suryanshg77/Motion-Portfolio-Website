"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function Works() {
  return (
    <main className="min-h-screen w-full relative bg-[#0a0a0a] bg-grid flex items-center justify-center overflow-hidden pt-20 pb-32">
      <div className="perspective-container relative w-full max-w-7xl h-[70vh] flex items-center justify-center">
        {projects.map((project, i) => {
          // Calculate a semi-random but consistent 3D position
          const rotateY = (i % 2 === 0 ? 1 : -1) * (15 + (i * 5));
          const rotateX = (i % 3 === 0 ? 1 : -1) * (10 + (i * 2));
          const translateZ = (i * -100) + 200;
          const translateX = (i % 2 === 0 ? 1 : -1) * (150 + (i * 30));
          const translateY = (i % 3 === 0 ? 1 : -1) * (100 + (i * 20));

          return (
            <motion.div
              key={project.slug}
              className="absolute"
              initial={{ 
                opacity: 0, 
                rotateY: 0,
                rotateX: 0,
                z: -1000,
                x: 0,
                y: 0
              }}
              animate={{ 
                opacity: 1, 
                rotateY,
                rotateX,
                z: translateZ,
                x: translateX,
                y: translateY
              }}
              whileHover={{ 
                scale: 1.1,
                rotateY: 0,
                rotateX: 0,
                z: translateZ + 100,
                zIndex: 50
              }}
              transition={{ 
                duration: 1.2, 
                delay: i * 0.1, 
                ease: [0.23, 1, 0.32, 1] 
              }}
              style={{
                transformStyle: "preserve-3d"
              }}
            >
              <Link href={`/works/${project.slug}`} data-cursor={project.title}>
                <div 
                  className="w-48 h-32 md:w-80 md:h-56 rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative"
                  style={{ backgroundColor: project.color }}
                >
                  <div className="absolute inset-0 opacity-40 mix-blend-overlay"
                       style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
                  {/* Abstract shapes inside the card based on the project */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-1/2 h-1/2 rounded-full border-4 border-black/20 mix-blend-overlay animate-[spin_10s_linear_infinite]" />
                    <div className="w-1/3 h-1/3 absolute bg-white/20 blur-xl" />
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </main>
  );
}
