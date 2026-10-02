"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [isEntering, setIsEntering] = useState(false);

  const handleEnter = (withSound: boolean) => {
    setIsEntering(true);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("sound", withSound ? "on" : "off");
    }
    
    setTimeout(() => {
      router.push("/works");
    }, 1500);
  };

  return (
    <main className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] text-white">
      <AnimatePresence>
        {!isEntering && (
          <motion.div
            key="entrance"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5, filter: "blur(20px)" }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="flex flex-col items-center justify-center z-10 w-full h-full relative"
          >
            {/* The 3D Sphere Logo */}
            <motion.div 
              className="w-32 h-32 md:w-40 md:h-40 rounded-full sphere-gradient relative flex items-center justify-center mb-12 shadow-2xl"
              animate={{ 
                y: [-10, 10, -10],
                rotateZ: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {/* Subtle smile / face detail mimicking the reference */}
              <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-white/80 rounded-full blur-[1px]" />
              <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-white/80 rounded-full blur-[1px]" />
              <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-12 h-4 border-b-4 border-white/80 rounded-full blur-[1px]" />
            </motion.div>
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-center mb-12"
            >
              <h1 className="text-xl md:text-3xl font-medium tracking-tight leading-tight">
                motion & digital experience studio<br/>based globally
              </h1>
            </motion.div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <button
                onClick={() => handleEnter(true)}
                className="bg-white text-black px-6 py-3 rounded-full text-base font-medium flex items-center gap-3 hover:scale-105 transition-transform duration-300"
                data-cursor="true"
              >
                enter with sound <span className="text-[10px]">●</span>
              </button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="absolute bottom-8"
            >
              <button
                onClick={() => handleEnter(false)}
                className="text-xs tracking-widest text-white/40 hover:text-white transition-colors"
                data-cursor="true"
              >
                enter without sound
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
