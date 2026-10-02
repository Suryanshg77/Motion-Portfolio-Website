"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <main className="min-h-screen pt-32 pb-32 px-6 md:px-10 lg:px-20 flex flex-col justify-between">
      
      <div className="flex-grow flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          className="w-full"
        >
          <p className="text-sm uppercase tracking-widest text-white/50 mb-8 border-b border-white/20 pb-4 w-max">Get in touch</p>
          <a 
            href="mailto:hello@mahatvakaju.com" 
            className="text-fluid-h2 font-bold tracking-tighter uppercase hover:text-white/50 transition-colors inline-block"
          >
            HELLO@
            <br />
            MAHATVAKAJU.COM
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/20 pt-8 mt-20 text-sm font-mono text-white/50"
      >
        <div>
          <p className="uppercase tracking-widest text-white mb-2">Location</p>
          <p>Global / Remote</p>
        </div>
        <div>
          <p className="uppercase tracking-widest text-white mb-2">Socials</p>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Twitter (X)</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Behance</a></li>
          </ul>
        </div>
      </motion.div>

    </main>
  );
}
