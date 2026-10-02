"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/projects";
import { useState } from "react";

export default function Works() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 md:px-10 lg:px-20 relative">
      <div className="mb-20">
        <h1 className="text-fluid-h2 font-bold tracking-tighter uppercase">Selected Works</h1>
        <div className="flex justify-between items-end border-b border-white/20 pb-4 mt-8">
          <p className="text-sm text-white/50">(2021—2024)</p>
          <p className="text-sm text-white/50">{projects.length} Projects</p>
        </div>
      </div>

      <div className="flex flex-col relative z-10">
        {projects.map((project, i) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}
          >
            <Link 
              href={`/works/${project.slug}`}
              className="group block border-b border-white/10 py-10 md:py-16 hover:border-white/40 transition-colors relative"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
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
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
              />
            </Link>
          </motion.div>
        ))}
      </div>
      
      {/* Abstract floating visual based on hovered project */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] blur-3xl opacity-20 mix-blend-screen transition-all duration-1000 ease-out">
        {projects.map((p) => (
          <div 
            key={p.id + 'bg'}
            className="absolute inset-0 rounded-full transition-opacity duration-500"
            style={{ 
              backgroundColor: p.color,
              opacity: hoveredProject === p.id ? 1 : 0,
              transform: hoveredProject === p.id ? 'scale(1)' : 'scale(0.8)'
            }}
          />
        ))}
      </div>
    </main>
  );
}
