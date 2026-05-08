import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { usePlayer } from "../contexts/PlayerContext";

const NOTIFICATIONS = [
  null,
  { text: "Consider being a Patreon", link: "https://patreon.com/Jacobkoopman", type: "patreon" },
  null,
  null,
  { text: "Latest on Chats & Tunes", link: "https://www.twitch.tv/jakumaru/schedule", type: "twitch" },
  null
];

export function MobileNotificationBar({ activeSection }: { activeSection?: string }) {
  const [index, setIndex] = useState(0);
  const { openPrompt } = usePlayer();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % NOTIFICATIONS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const current = NOTIFICATIONS[index];

  return (
    <>
      <div className="mobile-notification-bar md:hidden fixed bottom-0 left-0 w-full z-[100] pointer-events-none drop-shadow-[0_-5px_15px_rgba(0,0,0,0.5)] transition-transform duration-500 will-change-transform">
         <AnimatePresence mode="wait">
           {current && activeSection !== 'home' && (
             <motion.div
               key={index}
               initial={{ y: "100%" }}
               animate={{ y: 0 }}
               exit={{ y: "100%" }}
               transition={{ duration: 0.4, ease: "easeInOut" }}
               className="pointer-events-auto bg-black/10 backdrop-blur-md border-t border-white/25 py-2.5 px-4 flex items-center justify-center cursor-pointer"
               onClick={(e) => {
                 if (current.type === 'twitch') {
                   e.preventDefault();
                   openPrompt("Chats & Tunes", "Twitch", current.link);
                 } else {
                   window.open(current.link, '_blank');
                 }
               }}
             >
               <div className="flex items-center justify-between w-full h-full text-xs font-medium tracking-[0.1em] text-white hover:text-white transition-colors group">
                 <span className="flex-grow text-center ml-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] uppercase">{current.text}</span>
                 <ArrowRight className="w-4 h-4 text-white group-hover:text-teal-400 group-hover:translate-x-1 transition-all mr-2" />
               </div>
             </motion.div>
           )}
         </AnimatePresence>
      </div>
    </>
  );
}
