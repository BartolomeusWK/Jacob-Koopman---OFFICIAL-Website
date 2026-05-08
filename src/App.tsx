/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import { Navigation } from "./components/Navigation";
import { FloatingLinks } from "./components/FloatingLinks";
import { MobileNotificationBar } from "./components/MobileNotificationBar";
import { Home } from "./pages/Home";
import { Contact } from "./pages/Contact";
import { Bio } from "./pages/Bio";
import { Music } from "./pages/Music";
import { PageBackground } from "./components/PageBackground";
import { ChevronUp, ChevronDown, ChevronsUp, ChevronsDown, X, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PlayerProvider } from "./contexts/PlayerContext";

function PopupBlockerToast() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show subtle toast shortly after load
    const timer = setTimeout(() => {
      const hasSeenToast = sessionStorage.getItem('hasSeenPopupToast');
      if (!hasSeenToast) {
        setIsVisible(true);
        sessionStorage.setItem('hasSeenPopupToast', 'true');
        
        // Auto-dismiss after 10 seconds
        setTimeout(() => setIsVisible(false), 10000);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] pointer-events-auto"
        >
          <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-full py-2 px-4 shadow-2xl flex items-center space-x-3 text-xs md:text-sm">
            <Info className="w-4 h-4 text-teal-400" />
            <span className="text-white/80 font-light tracking-wide whitespace-nowrap">
               Please allow popups for the best user experience.
            </span>
            <button 
              onClick={() => setIsVisible(false)}
              className="p-1 hover:text-white text-white/50 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <PlayerProvider>
      <AppContent />
    </PlayerProvider>
  );
}

function AppContent() {
  const mainRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState<string>('home');

  React.useLayoutEffect(() => {
    // Force direct scroll to home section on mount BEFORE browser paints
    if (!window.location.hash && mainRef.current) {
      const homeEl = document.getElementById("home");
      if (homeEl) {
        // Direct assignment to scrollTop often works better than scrollTo on initial load with scroll snapping
        mainRef.current.scrollTop = homeEl.offsetTop;
      }
    }
    
    // Also attach a fallback handler just in case the browser resets it (common with older iOS Safari snapping)
    const fallbackTimeout = setTimeout(() => {
      if (!window.location.hash && mainRef.current) {
         const homeEl = document.getElementById("home");
         if (homeEl && mainRef.current.scrollTop < homeEl.offsetTop / 2) {
            mainRef.current.scrollTo({ top: homeEl.offsetTop, behavior: "instant" });
         }
      }
    }, 100);

    return () => clearTimeout(fallbackTimeout);
  }, []);

  useEffect(() => {
    // Determine actively focused section to update double-arrow UI logic
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.5 }); // Fire when 50% of the section is visible

    const sectionIds = ['bio', 'home', 'music', 'contact'];
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollUp = () => {
    if (activeSection === 'bio') {
      // Bring page inside bio to the very top explicitly
      const bioInnerContainer = document.querySelector('#bio > div.overflow-y-auto');
      if (bioInnerContainer) bioInnerContainer.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (mainRef.current) {
      mainRef.current.scrollBy({ top: -window.innerHeight, behavior: 'smooth' });
    }
  };

  const handleScrollDown = () => {
    if (activeSection === 'contact') {
      // Bring page inside contact all the way to the bottom explicit footer
      const contactInnerContainer = document.querySelector('#contact > div.flex-grow');
      if (contactInnerContainer) contactInnerContainer.scrollTo({ top: contactInnerContainer.scrollHeight, behavior: 'smooth' });
    } else if (mainRef.current) {
      mainRef.current.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  // Determine correct icons based on section bounds
  const UpIcon = activeSection === 'bio' ? ChevronsUp : ChevronUp;
  const DownIcon = activeSection === 'contact' ? ChevronsDown : ChevronDown;

  return (
    <div className="relative bg-black text-slate-50 font-sans selection:bg-teal-700/50 h-screen w-full overflow-hidden">
      <PopupBlockerToast />
      <Navigation />
      <FloatingLinks activeSection={activeSection} />
      <MobileNotificationBar activeSection={activeSection} />
      
      {/* Centralized Visual Scroll Navigation Overlay (Minimalist Japanese Design) */}
      <div className="fixed right-2 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2 md:gap-8 items-center w-12 text-white/40 pointer-events-none drop-shadow-md mix-blend-exclusion">
        <button 
          onClick={handleScrollUp} 
          className="pointer-events-auto hover:text-white transition-all hover:-translate-y-1 transform duration-300 flex flex-col items-center gap-3 group"
          aria-label={activeSection === 'bio' ? "Scroll To Top" : "Scroll Up"}
        >
          <UpIcon size={28} strokeWidth={1} />
          <span className="text-[10px] tracking-[0.3em] font-light opacity-0 group-hover:opacity-100 transition-opacity" style={{writingMode: "vertical-rl"}}>
            上へ
          </span>
        </button>
        
        <button 
          onClick={handleScrollDown} 
          className="pointer-events-auto hover:text-white transition-all hover:translate-y-1 transform duration-300 flex flex-col items-center gap-3 group"
          aria-label={activeSection === 'contact' ? "Scroll To Bottom" : "Scroll Down"}
        >
          <span className="text-[10px] tracking-[0.3em] font-light opacity-0 group-hover:opacity-100 transition-opacity" style={{writingMode: "vertical-rl"}}>
            下へ
          </span>
          <DownIcon size={28} strokeWidth={1} />
        </button>
      </div>
      
      <main ref={mainRef} className="w-full h-screen overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth relative">
        {/* BIO SECTION (At the top, initially hidden) */}
        <section id="bio" className="w-full h-screen snap-start snap-always relative">
          <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
            <PageBackground 
              url="https://images.unsplash.com/photo-1439405326854-014607f694d7?q=80&w=2600&auto=format&fit=crop" 
              variant="bio" 
            />
          </div>
          <Bio />
        </section>

        {/* HOME SECTION (Default landing zone) */}
        <section id="home" className="h-screen w-full snap-start snap-always relative overflow-hidden flex items-center">
          <PageBackground 
            url="https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=2600&auto=format&fit=crop" 
            variant="default" 
          />
          <Home />
        </section>

        {/* MUSIC SECTION */}
        <section id="music" className="h-screen w-full snap-start snap-always relative bg-[#041c2c]">
          <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
            <PageBackground 
              url="https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=2600&auto=format&fit=crop" 
              variant="music" 
            />
          </div>
          <Music />
        </section>

        {/* CONTACT SECTION (Pure black background + Footer below it) */}
        <section id="contact" className="h-screen w-full snap-start snap-always relative flex flex-col bg-black overflow-hidden">
          <div className="flex-grow flex items-center overflow-y-auto">
            <Contact />
          </div>
          <Footer />
        </section>
      </main>
    </div>
  );
}

function Footer() {
  return (
    <footer className="w-full py-6 md:py-8 px-6 text-center text-slate-600 text-sm border-t border-white/5 relative z-10 bg-black mt-auto shrink-0">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; 2026 Jacob Koopman. All rights reserved.</p>
        <div className="flex space-x-6 justify-center">
          <a href="#privacy" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
          <a href="#cookies" className="hover:text-teal-400 transition-colors">Cookies Policy</a>
        </div>
      </div>
    </footer>
  );
}
