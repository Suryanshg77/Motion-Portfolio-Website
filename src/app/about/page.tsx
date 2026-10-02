"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  const text = "MAHATVAKAJU is a creative digital studio exploring motion, visual design, technology and experimental storytelling.";
  const words = text.split(" ");

  return (
    <main className="min-h-screen pt-32 pb-32 px-6 md:px-10 lg:px-20">
      
      <div className="max-w-6xl mx-auto mb-32">
        <h1 className="text-fluid-h2 leading-none font-bold tracking-tighter uppercase mb-20 flex flex-wrap gap-x-4 md:gap-x-8 gap-y-4">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: [0.33, 1, 0.68, 1] }}
              className="inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="aspect-[3/4] bg-zinc-900 relative overflow-hidden group"
        >
          {/* Abstract Image Replacement */}
          <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-800 to-black z-0" />
          <div className="absolute inset-0 opacity-30 mix-blend-overlay group-hover:scale-105 transition-transform duration-1000"
               style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-[1px] border-white/20 rounded-full group-hover:scale-150 transition-transform duration-1000 ease-out" />
        </motion.div>

        <div className="flex flex-col justify-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xs uppercase tracking-widest text-white/50 mb-4 border-b border-white/20 pb-4">Approach</h2>
            <p className="text-xl md:text-2xl font-light leading-relaxed">
              We bridge the gap between technical precision and emotional resonance. Our work rejects templates in favor of bespoke, highly-crafted digital experiences that command attention.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-xs uppercase tracking-widest text-white/50 mb-4 border-b border-white/20 pb-4">Capabilities</h2>
            <ul className="text-xl md:text-2xl font-light leading-relaxed space-y-2">
              <li>Creative Direction</li>
              <li>Motion Design</li>
              <li>Web Development</li>
              <li>Interactive 3D</li>
              <li>Sound Design</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
