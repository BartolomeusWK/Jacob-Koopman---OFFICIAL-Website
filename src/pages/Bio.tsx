import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronUp } from "lucide-react";

export function Bio() {
  const lastParagraphRef = useRef<HTMLParagraphElement>(null);
  const bioContainerRef = useRef<HTMLDivElement>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowBackToTop(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (lastParagraphRef.current) {
      observer.observe(lastParagraphRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    if (bioContainerRef.current) {
      bioContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div ref={bioContainerRef} className="w-full h-full overflow-y-auto overflow-x-hidden flex flex-col items-center relative px-6 md:px-16 lg:px-24 pt-[48px] md:pt-[120px] pb-32 md:pb-40 scroll-smooth">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-lg md:max-w-xl lg:max-w-2xl mt-4 md:mt-24 pt-4 md:pt-12"
      >
        <h1 
          className="text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] text-white uppercase mb-8 leading-none drop-shadow-2xl font-black"
          style={{ fontFamily: "Impact, 'Arial Black', sans-serif", letterSpacing: "-0.02em", transform: "scaleY(1.1)", transformOrigin: "bottom left" }}
        >
          BIOGRAPHY
        </h1>
        
        <div className="flex flex-col gap-6 text-base sm:text-lg md:text-xl text-slate-100 font-light leading-relaxed drop-shadow-lg max-w-4xl">
          <p>
            Jacob Koopman’s journey began in Bali, Indonesia. Growing up surrounded by the rhythms of island life, he developed a fascination for sound that transcended hobbyism, teaching himself a wide range of instruments to find a language he could speak fluently across cultures. That spirit of connection eventually led him across the world to Dublin, Ireland, which has served as his creative home for over a decade.
          </p>
          <p>
            On the paving stones of Grafton Street, Jacob transformed the sidewalk into a world-class stage. As a full-time musician since 2012, he mastered the art of "moments"—those rare instances where a performer and a crowd of strangers become one. This raw, authentic energy didn't just stay on the streets; it caught the eye of the industry’s biggest names. From being the official face of Dublin City Council’s "Busker Fleadh" to appearing in Niall Horan’s Homecoming documentary alongside Lewis Capaldi, Jacob has become a definitive part of the Irish musical landscape.
          </p>
          <p>
            His artistry is defined by a restless, multi-instrumental curiosity. Using an arsenal of loop stations—from the classic RC-30 to the powerhouse RC-600 and Loopy Pro—Jacob builds intricate, soulful pop layers in real-time. This dynamic production has seen him move from the streets to the spotlight, recently opening for 6lack at Dublin’s historic Olympia Theatre and taking his show to the high seas as a featured guest solo artist for Virgin Voyages.
          </p>
          <p>
            Jacob’s creativity refuses to be contained by a single genre or alias. While his primary project blends heartfelt songwriting with energetic live production, his digital footprint has exploded to over 100 million YouTube views, reaching a global audience from Europe back to Asia. This reach allows him to pivot seamlessly between identities: producing lo-fi and chillhop as JakuBeats, and exploring his heavier roots through Futurescape, a progressive metal project that fuses cinematic production with raw, modern intensity.
          </p>
          <p ref={lastParagraphRef}>
            Whether he is busking in the rain in the UK, headlining a stage in Indonesia, or recording his next project under a new alias, the core of Jacob Koopman remains the same. He isn't just playing music; he is building a bridge between the vulnerability of a songwriter and the high-octane energy of a live producer, always searching for the next sound to share with the world.
          </p>
        </div>

      </motion.div>
    </div>
  );
}
