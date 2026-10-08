"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { projects } from "@/data/projects";
import { useEffect, useState } from "react";
import { useSound } from "@/context/SoundContext";

export default function ProjectDetail() {
  const params = useParams();
  const router = useRouter();
  const { playSound } = useSound();
  const [project, setProject] = useState<typeof projects[0] | null>(null);

  useEffect(() => {
    const slug = params?.slug as string;
    const currentIndex = projects.findIndex(p => p.slug === slug);
    
    if (currentIndex === -1) {
      router.push("/works");
      return;
    }

    setProject(projects[currentIndex]);
  }, [params, router]);

  if (!project) return null;

  return (
    <main className="min-h-screen relative bg-black pt-0">
      {/* Top right close button */}
      <div className="fixed top-6 right-6 md:top-10 md:right-10 z-50">
        <button 
          onClick={() => {
            playSound("projectClose");
            router.push("/works");
          }}
          onMouseEnter={() => playSound("hover")}
          className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center hover:bg-white hover:text-black transition-colors duration-300"
          data-cursor="true"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>

      {/* Cinematic Hero Section */}
      <div 
        className="w-full h-screen relative flex items-center justify-center overflow-hidden bg-black"
        data-cursor="play !"
      >
        {project.image && (
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-black/40 mix-blend-overlay z-0" />
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
          className="text-4xl md:text-7xl font-bold tracking-widest uppercase text-white mix-blend-difference z-10 drop-shadow-2xl"
        >
          {project.title}
        </motion.h1>
      </div>

      <div className="px-6 md:px-10 lg:px-20 py-20 md:py-32 max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/20 pt-8 mb-20"
        >
          <div>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-2">Category</h3>
            <p className="text-sm font-medium">{project.category}</p>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-2">Client</h3>
            <p className="text-sm font-medium">{project.client}</p>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-2">Year</h3>
            <p className="text-sm font-mono">{project.year}</p>
          </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-2xl md:text-4xl leading-tight tracking-tight font-light mb-32"
        >
          {project.description}
        </motion.p>
      </div>

      {/* Abstract Media Blocks */}
      <div className="w-full px-4 md:px-10 pb-32 space-y-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full h-[60vh] md:h-[90vh] rounded-2xl relative overflow-hidden bg-zinc-900"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />
          <div className="w-full h-full" style={{ background: `linear-gradient(135deg, ${project.color}, black)` }} />
          <div className="absolute inset-0 opacity-30 mix-blend-overlay"
               style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
        </motion.div>
      </div>
    </main>
  );
}
