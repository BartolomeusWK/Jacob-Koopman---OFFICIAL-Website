import React, { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink } from 'lucide-react';

interface StreamData {
  title: string;
  game_name: string;
  viewer_count: number;
  thumbnail_url: string;
}

interface TwitchStatusResponse {
  isLive: boolean;
  stream: StreamData | null;
  username: string;
}

export function TwitchIntegration() {
  const [status, setStatus] = useState<TwitchStatusResponse | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  
  const [isWatchingEmbedded, setIsWatchingEmbedded] = useState(false);
  
  // States: OFFLINE, LIVE
  const previousStatusRef = useRef<boolean>(false);
  const isInitialLoadRef = useRef<boolean>(true);
  const exitIntentArmedRef = useRef<boolean>(false);

  useEffect(() => {
    let pollingInterval: NodeJS.Timeout;

    const checkStatus = async () => {
      try {
        const response = await fetch('/api/twitch/status');
        if (!response.ok) return;
        
        const contentType = response.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
           return;
        }

        const data: TwitchStatusResponse = await response.json();
        
        setStatus(data);

        // State Transition Logic
        const isCurrentlyLive = data.isLive;
        const wasLive = previousStatusRef.current;
        const alreadyShown = sessionStorage.getItem('twitch_live_shown') === 'true';

        if (isInitialLoadRef.current) {
          // User Visit Behavior
          if (isCurrentlyLive && !alreadyShown) {
            // If streamer is LIVE on landing: arm exit-intent trigger
            exitIntentArmedRef.current = true;
          }
        } else {
          // Live During Session: OFFLINE -> LIVE
          if (!wasLive && isCurrentlyLive) {
            if (!alreadyShown) {
              // Immediately trigger popup
              setShowPopup(true);
              sessionStorage.setItem('twitch_live_shown', 'true');
              exitIntentArmedRef.current = false; // disarm
            }
          }
          
          // LIVE -> OFFLINE
          if (wasLive && !isCurrentlyLive) {
            // Reset state back to OFFLINE, clear session flags
            sessionStorage.removeItem('twitch_live_shown');
            setShowPopup(false);
            exitIntentArmedRef.current = false;
          }
        }

        previousStatusRef.current = isCurrentlyLive;
        isInitialLoadRef.current = false;
      } catch (error) {
        // Silently ignore errors (e.g. during dev server restarts or polling network failures)
        // to prevent alarming console logs for users.
      }
    };

    // Initial check
    checkStatus();

    // Poll every 30 seconds
    pollingInterval = setInterval(checkStatus, 30000);

    return () => clearInterval(pollingInterval);
  }, []);

  // Handle Exit Intent
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (
        exitIntentArmedRef.current &&
        e.clientY <= 0 &&
        sessionStorage.getItem('twitch_live_shown') !== 'true'
      ) {
        setShowPopup(true);
        sessionStorage.setItem('twitch_live_shown', 'true');
        exitIntentArmedRef.current = false;
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  if (!status) return null;

  const twitchUrl = `https://twitch.tv/${status.username}`;

  return (
    <>
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {showPopup && status.isLive && status.stream && !isWatchingEmbedded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 pointer-events-auto"
              onClick={() => setShowPopup(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 10 }}
                className="bg-[#0a0f12] border border-white/10 rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl relative flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button, floating over video */}
                <button 
                  onClick={() => setShowPopup(false)} 
                  className="absolute top-4 right-4 z-10 bg-black/50 backdrop-blur-md p-2 rounded-full text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Live Indicator Head floating over video */}
                <div className="absolute top-4 left-4 z-10 bg-[#bf94ff]/90 backdrop-blur-md border border-[#bf94ff]/30 text-white px-4 py-1.5 rounded-full flex items-center space-x-2 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                  <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold text-black drop-shadow-sm">Live Now</span>
                </div>

                {/* Video Player */}
                <div className="w-full aspect-video bg-black relative border-b border-white/10">
                  <iframe
                    src={`https://player.twitch.tv/?channel=${status.username}&parent=${window.location.hostname}&autoplay=true`}
                    height="100%"
                    width="100%"
                    frameBorder="0"
                    allowFullScreen
                    className="absolute inset-0"
                  ></iframe>
                </div>

                <div className="p-6 md:p-8 flex flex-col items-center text-center relative">
                  <h3 className="text-xl md:text-2xl text-white font-medium mb-1 tracking-wide font-sans leading-tight">
                     {status.username} is streaming
                  </h3>
                  <p className="text-slate-400 text-sm mb-6 flex flex-col items-center gap-1">
                    <span className="font-semibold text-white/90">"{status.stream.title}"</span>
                    <span className="text-xs text-white/50 tracking-wider uppercase mt-1">Playing {status.stream.game_name}</span>
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 w-full">
                    <button 
                      onClick={() => setIsWatchingEmbedded(true)}
                      className="w-full py-3.5 rounded-lg bg-[#bf94ff] text-zinc-900 hover:bg-white transition-colors uppercase tracking-[0.15em] text-[10px] md:text-xs font-bold shadow-lg"
                    >
                      Stay within the browser
                    </button>
                    <button 
                      onClick={() => {
                        window.open(twitchUrl, '_blank');
                        setShowPopup(false);
                      }}
                      className="w-full py-3.5 rounded-lg bg-white/5 text-white hover:bg-white/10 border border-white/5 transition-colors uppercase tracking-[0.15em] text-[10px] md:text-xs font-bold flex items-center justify-center gap-2"
                    >
                      Go to the platform <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {isWatchingEmbedded && status.isLive && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[10000] flex flex-col bg-black/95 backdrop-blur-3xl pointer-events-auto"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#bf94ff] animate-pulse"></span>
                  <span className="text-white/80 font-medium tracking-wide text-sm">{status.username}</span>
                  <span className="text-white/40 text-xs hidden sm:inline px-2">{status.stream?.title}</span>
                </div>
                <button 
                  onClick={() => setIsWatchingEmbedded(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 w-full h-full relative">
                <iframe
                  src={`https://player.twitch.tv/?channel=${status.username}&parent=${window.location.hostname}`}
                  height="100%"
                  width="100%"
                  frameBorder="0"
                  allowFullScreen
                  className="absolute inset-0"
                ></iframe>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
