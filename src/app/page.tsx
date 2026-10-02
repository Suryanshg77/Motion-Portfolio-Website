"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [isEntering, setIsEntering] = useState(false);

  const handleEnter = (withSound: boolean) => {
    setIsEntering(true);
    // In a real app, initialize AudioContext here if withSound is true
    // session storage or global state to remember sound preference
    if (typeof window !== "undefined") {
      sessionStorage.setItem("sound", withSound ? "on" : "off");
    }
    
    setTimeout(() => {
      router.push("/works");
    }, 1500);
  };

  return (
    <main className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black text-white">
      <AnimatePresence>
        {!isEntering && (
          <motion.div
            key="entrance"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="flex flex-col items-center justify-center z-10 w-full"
          >
            {/* Abstract visual center (Placeholder for 3D/video) */}
            <motion.div 
              className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-tr from-zinc-800 via-zinc-400 to-white mix-blend-screen blur-xl mb-12"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{ 
                duration: 8,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-center mb-16"
            >
              <h1 className="text-xl md:text-2xl font-light tracking-tight mb-2">MAHATVAKAJU</h1>
              <p className="text-sm md:text-base text-white/50 tracking-wide">creative digital studio</p>
            </motion.div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col items-center space-y-6"
            >
              <button
                onClick={() => handleEnter(true)}
                className="group relative px-8 py-4 bg-white text-black rounded-full text-sm font-medium tracking-widest overflow-hidden hover:scale-105 transition-transform duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  ENTER WITH SOUND <div className="w-2 h-2 bg-black rounded-full animate-pulse" />
                </span>
                <div className="absolute inset-0 bg-zinc-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </button>
              
              <button
                onClick={() => handleEnter(false)}
                className="text-xs tracking-widest text-white/40 hover:text-white transition-colors"
              >
                enter without sound
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Background grain/noise */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
    </main>
  );
}
