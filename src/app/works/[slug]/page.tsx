"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { projects } from "@/data/projects";
import { useEffect, useState } from "react";

export default function ProjectDetail() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<typeof projects[0] | null>(null);
  const [nextProject, setNextProject] = useState<typeof projects[0] | null>(null);

  useEffect(() => {
    const slug = params?.slug as string;
    const currentIndex = projects.findIndex(p => p.slug === slug);
    
    if (currentIndex === -1) {
      router.push("/works");
      return;
    }

    setProject(projects[currentIndex]);
    setNextProject(projects[(currentIndex + 1) % projects.length]);
  }, [params, router]);

  if (!project) return null;

  return (
    <main className="min-h-screen pt-32 pb-0 relative bg-black">
      <div className="px-6 md:px-10 lg:px-20 mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center mb-12"
        >
          <Link href="/works" className="text-sm uppercase tracking-widest text-white/50 hover:text-white flex items-center gap-2">
            <span className="text-xl">←</span> Back to works
          </Link>
          <span className="text-sm font-mono text-white/40">{project.id} / 08</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-fluid-h1 font-bold tracking-tighter uppercase mb-6"
        >
          {project.title}
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/20 pt-8 mt-12"
        >
          <div>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-2">Category</h3>
            <p className="text-sm">{project.category}</p>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-2">Client</h3>
            <p className="text-sm">{project.client}</p>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-2">Year</h3>
            <p className="text-sm font-mono">{project.year}</p>
          </div>
        </motion.div>
      </div>

      {/* Hero Visual */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="w-full h-[60vh] md:h-[80vh] bg-zinc-900 relative overflow-hidden flex items-center justify-center"
      >
        <div 
          className="absolute inset-0 opacity-20 mix-blend-screen"
          style={{ 
            background: `radial-gradient(circle at center, ${project.color}, transparent 70%)` 
          }} 
        />
        <div className="w-64 h-64 md:w-96 md:h-96 rounded-full border-[20px] md:border-[40px] border-black blur-md" style={{ borderColor: project.color }} />
      </motion.div>

      {/* Description */}
      <div className="px-6 md:px-10 lg:px-20 py-20 md:py-32 max-w-5xl mx-auto">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-2xl md:text-4xl leading-relaxed md:leading-snug tracking-tight font-light"
        >
          {project.description}
        </motion.p>
      </div>

      {/* Secondary Visuals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="aspect-square bg-zinc-900 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-black to-transparent z-10" />
          <div className="w-full h-full" style={{ background: `linear-gradient(45deg, ${project.color}, black)` }} />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="aspect-square bg-zinc-900 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-bl from-black to-transparent z-10" />
          <div className="w-full h-full scale-150" style={{ background: `radial-gradient(circle at top right, ${project.color}, black)` }} />
        </motion.div>
      </div>

      {/* Next Project */}
      {nextProject && (
        <Link 
          href={`/works/${nextProject.slug}`}
          className="block w-full border-t border-white/20 hover:bg-white hover:text-black transition-colors duration-500 group cursor-none"
        >
          <div className="px-6 md:px-10 lg:px-20 py-20 md:py-32 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <p className="text-sm uppercase tracking-widest mb-4 opacity-50 group-hover:opacity-100 transition-opacity">Next Project</p>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase">{nextProject.title}</h2>
            </div>
            <div className="text-4xl md:text-6xl group-hover:translate-x-4 transition-transform duration-500">
              →
            </div>
          </div>
        </Link>
      )}
    </main>
  );
}
