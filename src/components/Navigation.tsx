"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "WORKS", href: "/works" },
  { name: "ABOUT", href: "/about" },
  { name: "CONTACT", href: "/contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setSoundOn(sessionStorage.getItem("sound") === "on");
    }
  }, []);

  const toggleSound = () => {
    setSoundOn(!soundOn);
    sessionStorage.setItem("sound", !soundOn ? "on" : "off");
  };

  const isLanding = pathname === "/";

  return (
    <>
      <header className="fixed top-0 left-0 w-full p-6 md:p-8 flex justify-between items-start z-50 pointer-events-none text-white">
        {/* Left: Logo Sphere */}
        <div className="pointer-events-auto">
          {!isLanding && (
            <Link href="/" className="block w-12 h-12 rounded-full sphere-gradient hover:scale-110 transition-transform duration-300" data-cursor="home" />
          )}
        </div>

        {/* Center: View Toggle (Only on works) */}
        {pathname === "/works" && (
          <div className="pointer-events-auto flex items-center gap-3 text-sm font-medium">
            <button className="hover:text-white/70 transition-colors" data-cursor="spiral">spiral</button>
            <span className="text-[10px]">●</span>
            <button className="text-white/40 hover:text-white transition-colors" data-cursor="list">list</button>
          </div>
        )}
        
        {/* Right: Menu Pill */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="pointer-events-auto bg-white text-black px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 hover:scale-105 transition-transform duration-300"
          data-cursor="true"
        >
          {isOpen ? "close" : "menu"} <span className="text-[10px]">●</span>
        </button>
      </header>

      {/* Bottom Fixed Elements */}
      {!isLanding && (
        <div className="fixed bottom-0 left-0 w-full p-6 md:p-8 flex justify-between items-end z-40 pointer-events-none">
          {/* Rotating Badge */}
          <div className="w-24 h-24 rounded-lg overflow-hidden relative pointer-events-auto group">
             <div className="absolute inset-0 bg-gradient-to-tr from-green-500 to-yellow-500 rounded-lg transform rotate-12 group-hover:rotate-0 transition-transform duration-500" />
             <div className="absolute inset-0 flex items-center justify-center animate-[spin_10s_linear_infinite]">
                <svg viewBox="0 0 100 100" className="w-full h-full p-2">
                  <path id="curve" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                  <text className="text-[14px] font-bold fill-white tracking-widest uppercase">
                    <textPath href="#curve" startOffset="0">
                      showreel ● 2026 ● showreel ● 2026 ●
                    </textPath>
                  </text>
                </svg>
             </div>
          </div>

          {/* Sound Toggle */}
          <button 
            onClick={toggleSound}
            className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center pointer-events-auto hover:scale-110 transition-transform duration-300"
            data-cursor="true"
          >
            {soundOn ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
            )}
          </button>
        </div>
      )}

      {/* Fullscreen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at calc(100% - 3rem) 3rem)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-[#0d0d0d] z-40 flex flex-col justify-center px-6 md:px-20 bg-grid"
          >
            <nav className="flex flex-col space-y-4 md:space-y-6 mt-20">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.33, 1, 0.68, 1] }}
                >
                  <Link 
                    href={link.href}
                    className="text-6xl md:text-9xl font-bold tracking-tighter hover:text-white/50 transition-colors block w-fit"
                    data-cursor="true"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
