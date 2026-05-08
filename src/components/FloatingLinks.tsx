import React, { useState, useEffect } from "react";
import { Youtube } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { usePlayer } from "../contexts/PlayerContext";

export function FloatingLinks({ activeSection }: { activeSection?: string }) {
  const [isOrbiting, setIsOrbiting] = useState(false);
  const { openPrompt } = usePlayer();

  useEffect(() => {
    const orbitInterval = setInterval(() => {
      setIsOrbiting(true);
      setTimeout(() => setIsOrbiting(false), 5000); // Stop orbiting after 5s
    }, 30000); // Trigger every 30 seconds

    return () => clearInterval(orbitInterval);
  }, []);

  return (
    <AnimatePresence>
      {activeSection !== 'home' && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
          className="fixed left-4 md:left-6 top-1/2 -translate-y-1/2 flex flex-col gap-12 lg:gap-16 z-40 hidden lg:flex"
        >
          <div className="relative">
            <button 
              onClick={(e) => {
                e.preventDefault();
                openPrompt("Chats & Tunes", "Twitch", "https://www.twitch.tv/jakumaru/schedule");
              }}
              className="group relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:border-red-500/50 hover:bg-black/60 transition-all duration-300 z-10 cursor-pointer"
            >
              <div className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 ${isOrbiting ? 'bg-red-600 animate-pulse group-hover:bg-red-500 shadow-[0_0_8px_rgba(220,38,38,0.8)]' : 'bg-white/70 group-hover:bg-white'}`} />
              <span className="absolute left-12 md:left-14 bg-black/80 text-white text-xs px-3 py-1.5 rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 font-mono uppercase tracking-widest">
                Chats & Tunes
              </span>
            </button>

            {/* Orbiting Text Animation */}
            <AnimatePresence>
              {isOrbiting && (
                <motion.div
                  initial={{ rotate: 0, opacity: 0 }}
                  animate={{ rotate: 360, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ 
                    rotate: { duration: 5, ease: "linear" },
                    opacity: { duration: 0.5 }
                  }}
                  className="absolute inset-0 pointer-events-none flex items-center justify-center -z-10"
                >
                  <svg viewBox="0 0 100 100" className="w-[84px] h-[84px] md:w-[96px] md:h-[96px] absolute scale-110">
                    <path
                      id="textPathCircle"
                      d="M 50, 50 m -32, 0 a 32,32 0 1,1 64,0 a 32,32 0 1,1 -64,0"
                      fill="transparent"
                    />
                    <text className="text-[10.5px] font-mono tracking-[0.2em] fill-[#00ffcc] font-medium" style={{letterSpacing: "4px"}}>
                      <textPath href="#textPathCircle" startOffset="0%">
                        • CHATS &amp; TUNES •
                      </textPath>
                    </text>
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a 
            href="https://patreon.com/Jacobkoopman"
            target="_blank" 
            rel="noreferrer"
            className="group relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:border-[#f96854]/50 hover:bg-black/60 transition-all duration-300"
          >
            <svg 
              viewBox="0 0 24 24" 
              className="w-3.5 h-3.5 md:w-4 md:h-4 text-slate-300 group-hover:text-[#f96854] fill-current transition-colors"
            >
              <path d="M15.385 0C10.638 0 6.786 3.854 6.786 8.599c0 4.745 3.852 8.598 8.599 8.598 4.74 0 8.595-3.853 8.595-8.598C23.98 3.854 20.125 0 15.385 0zm-8.31 24h-3.32V0h3.32v24z" />
            </svg>
            <span className="absolute left-12 md:left-14 bg-black/80 text-white text-xs px-3 py-1.5 rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 font-mono uppercase tracking-widest">
              Patreon
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
