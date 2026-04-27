import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Home() {
  const [cycleCount, setCycleCount] = useState(0);
  const [showLayers, setShowLayers] = useState(false);

  useEffect(() => {
    // Reset to clean state at beginning of cycle
    setShowLayers(false);
    
    // After 2.5 seconds: show the animated layers/clones using ease-in-out
    const multiplyTimer = setTimeout(() => {
      setShowLayers(true);
    }, 2500);

    // After 2500ms + 1200ms (animation in) + 1300ms (hold) = 5000ms
    const dropTimer = setTimeout(() => {
      setShowLayers(false);
    }, 5000);

    // After 35 seconds: restart the entire sequence
    const cycleTimer = setTimeout(() => {
      setCycleCount(c => c + 1);
    }, 35000);

    return () => {
      clearTimeout(multiplyTimer);
      clearTimeout(dropTimer);
      clearTimeout(cycleTimer);
    };
  }, [cycleCount]);

  const solidVariants = {
    hidden: { opacity: 0, y: -15, filter: "blur(4px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)", 
      transition: { duration: 1.2, ease: "easeInOut" } 
    }
  };

  const strokedVariants = {
    hidden: { opacity: 0, y: -10, filter: "blur(2px)" },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { delay: custom * 0.2, duration: 1.2, ease: "easeInOut" }
    }),
    exit: (custom: number) => ({
      opacity: 0,
      y: 80,
      filter: "blur(8px)",
      transition: { delay: (3 - custom) * 0.1, duration: 0.6, ease: "easeInOut" }
    })
  };

  const bottomTextVariants = {
    hidden: { opacity: 0 },
    visible: (custom: number) => ({
      opacity: 1,
      transition: { delay: custom * 0.15, duration: 1.2, ease: "easeInOut" }
    })
  };

  return (
    <div className="w-full flex flex-col items-center justify-center text-center relative px-6 h-full min-h-[100vh]">
      
      {/* Decorative Japanese Minimalist Elements (Top Left) */}
      <div 
        className="absolute top-[15vh] left-6 md:left-12 z-30 opacity-70 hover:opacity-100 transition-opacity duration-500"
        style={{ writingMode: "vertical-rl" }}
      >
        <a 
          href="https://youtu.be/yv1OHFVfeqM?si=2U8Mv_db8tSw2_1w" 
          target="_blank" 
          rel="noreferrer" 
          className="flex flex-col items-center gap-6 cursor-pointer group"
        >
          <span className="text-white/80 group-hover:text-white text-xl tracking-[0.3em] font-light transition-colors">
            未来
          </span>
          <div className="w-[1px] h-12 bg-white/30 group-hover:bg-white/70 transition-colors my-2" />
          <span className="uppercase text-[10px] tracking-[0.2em] text-white/50 group-hover:text-white/90 hidden md:block transition-colors">
            Futurescape
          </span>
        </a>
      </div>

      {/* Decorative Japanese Minimalist Elements (Bottom Right) */}
      <div 
        className="absolute bottom-[10vh] md:bottom-[7vh] right-6 md:right-12 z-30 opacity-70 hover:opacity-100 transition-opacity duration-500"
        style={{ writingMode: "vertical-rl" }}
      >
        <a 
          href="https://youtu.be/s9EVePT5t4c?si=8bh49viTqNa-pCTQ" 
          target="_blank" 
          rel="noreferrer" 
          className="flex flex-col items-center gap-6 cursor-pointer group"
        >
          <span className="uppercase text-[10px] tracking-[0.2em] text-white/50 group-hover:text-white/90 hidden md:block transition-colors">
            Weight of the Wave
          </span>
          <div className="w-[1px] h-12 bg-white/30 group-hover:bg-white/70 transition-colors my-2" />
          <span className="text-white/80 group-hover:text-white text-xl tracking-[0.3em] font-light transition-colors">
            波の重み
          </span>
        </a>
      </div>

      {/* Main Layered Animation */}
      <motion.div 
         layout 
         className="relative z-20 flex flex-col items-center flex-grow justify-center w-full max-h-[80vh] overflow-visible mt-12" 
         key={cycleCount}
      >
        
        {/* Layered Text Stack Wrapper */}
        <motion.div 
          layout
          className="flex flex-col items-center relative" 
          style={{ 
            fontFamily: "'Anton', Impact, 'Arial Black', sans-serif", 
            letterSpacing: "0.02em", 
            transform: "scaleY(1.15)", 
            transformOrigin: "center" 
          }}
        >
          
          <motion.div
            layout
            initial="hidden"
            animate="visible"
            variants={solidVariants}
            className="text-[4.5rem] sm:text-7xl md:text-8xl lg:text-[9rem] text-white uppercase leading-[0.85] relative z-40 drop-shadow-2xl"
          >
            JACOB KOOPMAN
          </motion.div>

          <AnimatePresence>
            {showLayers && (
              <motion.div
                 layout
                 initial={{ height: "auto" }}
                 animate={{ height: "auto" }}
                 exit={{ height: 0, transition: { delay: 0.1, duration: 0.6, ease: "easeInOut" } }}
                 className="flex flex-col items-center relative w-full overflow-visible"
              >
                <motion.div
                  layout
                  custom={1}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={strokedVariants}
                  className="text-[4.5rem] sm:text-7xl md:text-8xl lg:text-[9rem] uppercase leading-[0.85] relative z-30 -mt-2 md:-mt-4"
                  style={{ WebkitTextStroke: "2px rgba(255,255,255,0.85)", color: "transparent" }}
                >
                  JACOB KOOPMAN
                </motion.div>
                
                {/* Second clone */}
                <motion.div
                  layout
                  custom={2}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={strokedVariants}
                  className="text-[4.5rem] sm:text-7xl md:text-8xl lg:text-[9rem] uppercase leading-[0.85] relative z-20 -mt-2 md:-mt-4"
                  style={{ WebkitTextStroke: "2px rgba(255,255,255,0.5)", color: "transparent" }}
                >
                  JACOB KOOPMAN
                </motion.div>

                {/* Third clone (Hidden on Mobile completely to avoid crowding) */}
                <motion.div
                  layout
                  custom={3}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={strokedVariants}
                  className="hidden md:block text-[4.5rem] sm:text-7xl md:text-8xl lg:text-[9rem] uppercase leading-[0.85] relative z-10 -mt-2 md:-mt-4"
                  style={{ WebkitTextStroke: "2px rgba(255,255,255,0.2)", color: "transparent" }}
                >
                  JACOB KOOPMAN
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>

        {/* Japanese Subtitle (Forced to single line) */}
        <motion.div
            layout
            custom={4}
            initial="hidden"
            animate="visible"
            variants={bottomTextVariants}
            className="mt-10 md:mt-12 text-lg xs:text-xl sm:text-3xl md:text-4xl text-slate-200 font-light tracking-[0.2em] sm:tracking-[0.5em] drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] z-50 relative whitespace-nowrap"
          >
            ジャコブ・クープマン
        </motion.div>
      </motion.div>

      {/* Footer Role Text (Anchored completely to bottom on mobile, inline on desktop) */}
      <motion.p 
        layout
        custom={5}
        initial="hidden"
        animate="visible"
        variants={bottomTextVariants}
        className="absolute bottom-10 left-0 right-0 mx-auto w-full text-center md:relative md:bottom-auto text-white/80 uppercase text-[10px] md:text-sm font-medium mt-0 md:mt-16 tracking-[0.2em] md:tracking-[0.3em] z-50 px-4"
      >
        Singer &bull; Songwriter &bull; Performer
      </motion.p>

    </div>
  );
}
