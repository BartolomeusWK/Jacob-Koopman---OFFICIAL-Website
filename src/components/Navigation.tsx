import React, { useState, useEffect } from "react";
import { cn } from "../lib/utils";
import { Instagram, Facebook, Youtube, Music2, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import logoUrl from "src/pages/JK LOGO - Website.png";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    
    // Add popstate listener to handle browser back button
    const handlePopState = () => {
      if (isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [isOpen]);

  const toggleMenu = () => {
    if (!isOpen) {
      // Push state to browser history immediately before opening so back button works for the menu
      window.history.pushState({ menuOpen: true }, "");
      setIsOpen(true);
    } else {
      window.history.back(); // triggers popstate which sets isOpen(false)
    }
  };

  const links = [
    { to: "bio", label: "Bio" },
    { to: "music", label: "Music" },
    { to: "contact", label: "Contact" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:py-8 flex justify-between items-center transition-colors duration-500 bg-transparent pointer-events-none">
        <div className="pointer-events-auto">
          <a 
            href="#home" 
            className="z-50 relative flex items-center group"
            onClick={(e) => handleScroll(e, 'home')}
          >
            <img 
              src={logoUrl} 
              alt="Jacob Koopman Logo" 
              className="h-[64px] md:h-[96px] w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity drop-shadow-md brightness-200"
            />
          </a>
        </div>
        
        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center space-x-12 text-sm tracking-[0.2em] uppercase font-bold text-white z-50 pointer-events-auto">
          {links.map((link) => (
            <a 
              key={link.to}
              href={`#${link.to}`} 
              onClick={(e) => handleScroll(e, link.to)}
              className="relative hover:text-teal-400 transition-colors py-2 cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          
          <div className="flex space-x-6 items-center pl-6 border-l border-white/20">
            <a href="https://open.spotify.com/artist/54NoJVgezmrMKZp2G1wznx" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.84.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.239.54-.959.72-1.559.3z"/>
              </svg>
            </a>
            <a href="https://music.apple.com/us/artist/jacob-koopman/1227862912" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
              <Music2 className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/jakumaru/" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/Jacobpkoopman" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button 
          onClick={toggleMenu}
          className="lg:hidden text-white hover:text-teal-400 transition-colors relative p-2 pointer-events-auto"
          style={{ zIndex: 9999 }}
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </header>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                // Clicking the background itself will close via back operation
                window.history.back();
              }
            }}
            className="fixed inset-0 bg-black/95 backdrop-blur-lg flex flex-col items-center justify-center pointer-events-auto"
            style={{ zIndex: 9998 }}
          >
            <nav className="flex flex-col space-y-8 text-center mb-12">
              {links.map((link) => (
                <a 
                  key={link.to}
                  href={`#${link.to}`} 
                  onClick={(e) => handleScroll(e, link.to)}
                  className="text-3xl font-serif tracking-widest uppercase text-white hover:text-teal-400 transition-colors cursor-pointer"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex space-x-8 text-white">
              <a href="https://open.spotify.com/artist/54NoJVgezmrMKZp2G1wznx" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.84.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.239.54-.959.72-1.559.3z"/>
                </svg>
              </a>
              <a href="https://music.apple.com/us/artist/jacob-koopman/1227862912" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
                <Music2 className="w-6 h-6" />
              </a>
              <a href="https://www.instagram.com/jakumaru/" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://www.facebook.com/Jacobpkoopman" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
