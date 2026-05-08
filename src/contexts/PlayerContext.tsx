import React, { createContext, useContext, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Maximize2, Expand } from 'lucide-react';

export const getEmbedUrl = (url: string, platform: string) => {
  if (platform === 'Spotify') {
    const match = url.match(/track\/([a-zA-Z0-9]+)/);
    if (match) return `https://open.spotify.com/embed/track/${match[1]}?utm_source=generator`;
  }
  if (platform === 'Apple Music') {
     return url.replace('music.apple.com', 'embed.music.apple.com');
  }
  if (platform === 'YouTube') {
     let videoId = '';
     if (url.includes('youtu.be/')) {
       videoId = url.split('youtu.be/')[1].split('?')[0];
     } else if (url.includes('youtube.com/watch')) {
       try {
         const urlParams = new URL(url).searchParams;
         videoId = urlParams.get('v') || '';
       } catch (e) { }
     }
     if (videoId) return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  }
  if (platform === 'Twitch') {
    const parent = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
    const match = url.match(/twitch\.tv\/([^/]+)/);
    const channel = match ? match[1] : 'jakumaru';
    return `https://player.twitch.tv/?channel=${channel}&parent=${parent}&autoplay=true`;
  }
  return url;
};

type PromptData = { title: string, platform: string, url: string } | null;
type PlayerData = { title: string, platform: string, embedUrl: string, originalUrl: string } | null;

interface PlayerContextType {
  openPrompt: (title: string, platform: string, url: string) => void;
}

export const PlayerContext = createContext<PlayerContextType | null>(null);

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) throw new Error("usePlayer must be used within PlayerProvider");
  return context;
};

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [promptData, setPromptData] = useState<PromptData>(null);
  const [playerData, setPlayerData] = useState<PlayerData>(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const iframeContainerRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (playerData) {
      document.body.classList.add('has-mini-player');
      if (isMinimized) {
        document.body.classList.add('has-mini-player-minimized');
      } else {
        document.body.classList.remove('has-mini-player-minimized');
      }
    } else {
      document.body.classList.remove('has-mini-player');
      document.body.classList.remove('has-mini-player-minimized');
    }
    return () => {
      document.body.classList.remove('has-mini-player');
      document.body.classList.remove('has-mini-player-minimized');
    };
  }, [playerData, isMinimized]);

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (iframeContainerRef.current) {
      if (iframeContainerRef.current.requestFullscreen) {
        iframeContainerRef.current.requestFullscreen();
      } else if ((iframeContainerRef.current as any).webkitRequestFullscreen) {
        (iframeContainerRef.current as any).webkitRequestFullscreen();
      }
    }
  };

  return (
    <PlayerContext.Provider value={{ openPrompt: (title, platform, url) => setPromptData({ title, platform, url }) }}>
      {children}
      
      {/* Prompt Modal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {promptData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 backdrop-blur-md p-6 pointer-events-auto"
              onClick={() => setPromptData(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 10 }}
                className="bg-[#0a0f12] border border-white/10 rounded-2xl p-6 md:p-8 max-w-sm w-full shadow-2xl relative text-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  onClick={() => setPromptData(null)} 
                  className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <h3 className="text-lg md:text-xl text-white font-medium mb-3 tracking-wide font-sans">
                   Leaving the site
                </h3>
                <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                  You're about to open <span className="text-teal-400 font-medium">"{promptData.title}"</span> on <span className="font-semibold text-white">{promptData.platform}</span>. Would you like to play it in a new window and stay on the site, or move to the platform?
                </p>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => {
                      setPlayerData({ 
                        title: promptData.title, 
                        platform: promptData.platform, 
                        originalUrl: promptData.url,
                        embedUrl: getEmbedUrl(promptData.url, promptData.platform) 
                      });
                      setIsMinimized(false);
                      setPromptData(null);
                    }}
                    className="w-full py-3.5 rounded-lg bg-teal-500/10 text-teal-400 hover:bg-teal-500/20 border border-teal-500/20 transition-colors uppercase tracking-[0.2em] text-[10px] md:text-xs font-bold"
                  >
                    Play in Background
                  </button>
                  <button 
                    onClick={() => {
                      window.open(promptData.url, '_blank');
                      setPromptData(null);
                    }}
                    className="w-full py-3.5 rounded-lg bg-white/5 text-white hover:bg-white/10 border border-white/5 transition-colors uppercase tracking-[0.2em] text-[10px] md:text-xs font-bold"
                  >
                    Go to Platform
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Mini Player Floating Widget */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {playerData && (
            <motion.div
              initial={{ y: 200, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 200, opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={`fixed z-[10001] transition-all duration-500 ease-in-out drop-shadow-2xl bottom-0 left-0 w-full lg:left-auto lg:right-10 lg:bottom-10 lg:w-[380px] lg:rounded-t-xl lg:rounded-b-xl overflow-hidden shadow-2xl shadow-teal-900/20 pointer-events-auto bg-[#0a0f12]/95 backdrop-blur-xl border-t lg:border border-white/10`}
            >
              <div className="flex flex-col w-full h-full">
                <div className="flex justify-between items-center px-4 py-3 border-b border-white/10 bg-black/60 relative group cursor-pointer" onClick={() => setIsMinimized(!isMinimized)}>
                  <div className="flex items-center space-x-2">
                     <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
                     <span className="text-[10px] uppercase tracking-[0.2em] text-white/70 font-semibold truncate max-w-[200px]">
                       {playerData.title}
                     </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button onClick={handleFullscreen} className="text-white/40 hover:text-white transition-colors" aria-label="Fullscreen">
                      <Expand className="w-4 h-4" />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }} className="text-white/40 hover:text-white transition-colors" aria-label={isMinimized ? "Maximize" : "Minimize"}>
                      {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); setPlayerData(null); }} className="text-white/40 hover:text-red-400 transition-colors" aria-label="Close">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {/* Embed container - compresses to 1px height but remains functionally active to play music */}
                <div 
                  ref={iframeContainerRef}
                  className={`w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden bg-black ${isMinimized ? 'h-[1px] opacity-0' : 'h-[200px] lg:h-[180px] opacity-100'}`}
                >
                  <iframe 
                    src={playerData.embedUrl} 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    allowFullScreen 
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                    loading="lazy"
                    title={`${playerData.title} on ${playerData.platform}`}
                    className="w-full h-full object-cover min-h-[180px]"
                  ></iframe>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </PlayerContext.Provider>
  );
};
