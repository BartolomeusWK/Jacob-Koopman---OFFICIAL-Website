import React, { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Play, Youtube, Music2, Headphones, X, Minus, Maximize2 } from "lucide-react";

const getEmbedUrl = (url: string, platform: string) => {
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
       } catch (e) {
         // silently fail
       }
     }
     if (videoId) return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  }
  return url;
};

export function Music() {
  const [expandedTrack, setExpandedTrack] = useState<string | null>(null);
  const [promptData, setPromptData] = useState<{ song: string, platform: string, url: string } | null>(null);
  const [playerData, setPlayerData] = useState<{ song: string, platform: string, embedUrl: string } | null>(null);
  const [isMinimized, setIsMinimized] = useState(false);

  React.useEffect(() => {
    if (playerData) {
      document.body.classList.add('has-mini-player');
    } else {
      document.body.classList.remove('has-mini-player');
    }
    return () => document.body.classList.remove('has-mini-player');
  }, [playerData]);

  const tracks = [
    { id: "01", title: "Weight of the Wave", jp: "波の重み", links: { spotify: "https://open.spotify.com/track/3PnWybdZOQ8cFgtlnMxvVN?si=67c8e2499f674256", apple: "https://music.apple.com/id/song/weight-of-the-wave/1479979021?l=id", youtube: "https://youtu.be/s9EVePT5t4c?si=uS3YJ36iKN1iUGJy" } },
    { id: "02", title: "Is That What You Wanted?", jp: "それがあなたの望みですか", links: { spotify: "https://open.spotify.com/track/36JbnMwj6VTFwYdctaoKK0?si=f6a06447abd243a1", apple: "https://music.apple.com/id/song/is-that-what-you-wanted/1530745478?l=id", youtube: "https://youtu.be/DfS-DZwShFg?si=mo-9rve5GU2VvZ3c" } },
    { id: "03", title: "Slip", jp: "スリップ", links: { spotify: "https://open.spotify.com/track/5TDu9PQkKCGJ7cPHZUxCBm?si=d7aeaf33246f4d5a", apple: "https://music.apple.com/id/album/slip-single/1878578878?l=id" } },
    { id: "04", title: "From tonight until eternity", jp: "今夜から永遠に", links: { spotify: "https://open.spotify.com/track/3L40VGd2T0YR653P5zrMTX?si=65b78f0b9e5140c1", apple: "https://music.apple.com/id/song/from-tonight-until-eternity/1623439763?l=id", youtube: "https://youtu.be/mJHOABBEQ3o?si=5geSicZeg1DdtvkF" } },
    { id: "05", title: "Tell me", jp: "教えて", links: { spotify: "https://open.spotify.com/track/1lrg3f7hWNI5hOW3dfzrs0?si=38fe58239e5e42cb", apple: "https://music.apple.com/id/song/tell-me-feat-neolithic/1594465895?l=id" } },
    { id: "06", title: "MGCTRX", jp: "マジックトラックス", links: { spotify: "https://open.spotify.com/track/2Yh5XInVjKvVtzmdkbiw5a?si=d9ee0b20058b4df6", apple: "https://music.apple.com/id/song/mgctrx/1856783679?l=id", youtube: "https://youtu.be/W5SAFf2MirY?si=7e_FQTs49WljM6lj" } },
    { id: "07", title: "Ego", jp: "エゴ", links: { spotify: "https://open.spotify.com/track/1YNidBZDduVlIP4eiV2NFA?si=8f5531f0fc0d4e23", apple: "https://music.apple.com/id/song/ego/1553027495?l=id" } },
    { id: "08", title: "I'm Not Ready", jp: "準備ができていない", links: { spotify: "https://open.spotify.com/track/5uD2E3rltQasUjC43jBOMv?si=44a27561905e4653", apple: "https://music.apple.com/id/song/im-not-ready/1856567671?l=id" } },
    { id: "09", title: "Anchor", jp: "アンカー", links: { spotify: "https://open.spotify.com/track/3xa2lZ5NneSWHUWAF9ZJJz?si=c8fa4e88b7e84b07", apple: "https://music.apple.com/us/artist/jacob-koopman/1227862912" } },
  ];

  const handleTrackClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setExpandedTrack(expandedTrack === id ? null : id);
  };

  const handleExternalClick = (e: React.MouseEvent, song: string, platform: string, url: string) => {
    e.preventDefault();
    e.stopPropagation();
    setPromptData({ song, platform, url });
  };

  return (
    <div className="w-full h-full overflow-y-auto overflow-x-hidden flex justify-center items-start relative px-0 md:px-16 lg:px-24 pt-[100px] md:pt-[160px] pb-32 md:pb-48 scroll-smooth z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        viewport={{ once: true }}
        className="relative z-10 w-full max-w-7xl pb-16 md:pb-0"
      >
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-8 w-full max-w-full">
          
          {/* Left Column: Embed + Text List */}
          <div className="lg:col-span-7 flex flex-col px-4 md:px-0 w-full mt-4 md:mt-0">
            
            {/* Catalog List */}
            <div className="pt-2 px-2 md:px-0">
              <h2 className="text-[10px] md:text-xs font-sans font-medium text-white/50 tracking-[0.4em] uppercase mb-10 flex items-center">
                MUSIC & RELEASES <span className="w-6 md:w-8 h-[1px] bg-white/30 mx-4 md:mx-6"></span> 音楽
              </h2>

              <div className="flex flex-col space-y-4">
                {tracks.map((track, i) => (
                  <motion.div 
                    key={track.id}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    viewport={{ once: true }}
                    className="flex flex-col border-b border-white/10 group"
                  >
                    <a 
                      href="#"
                      onClick={(e) => handleTrackClick(track.id, e)}
                      className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between pb-6 pt-6 group-hover:border-white/50 transition-colors w-full cursor-pointer outline-none"
                    >
                      <div className="flex items-baseline space-x-4 sm:space-x-8">
                        <span className="text-[10px] text-teal-400/80 font-mono tracking-widest">{track.id}</span>
                        <span className="text-base sm:text-lg md:text-2xl text-slate-200 font-light tracking-wide group-hover:text-white transition-colors break-words">
                          {track.title}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 mt-2 sm:mt-0 pl-8 sm:pl-0">
                         <span className="text-[10px] sm:text-xs text-white/40 tracking-[0.3em] font-light group-hover:text-white/70 transition-colors hidden sm:block">
                          {track.jp}
                        </span>
                         <span className="text-[9px] sm:hidden text-white/30 tracking-[0.2em] font-light mt-1">
                          {track.jp}
                        </span>
                        <ArrowUpRight className={`w-4 h-4 text-white/20 group-hover:text-teal-400 transition-all hidden sm:block ${expandedTrack === track.id ? 'rotate-90 text-teal-400' : ''}`} />
                      </div>
                    </a>

                    <AnimatePresence>
                      {expandedTrack === track.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="flex space-x-6 pb-6 pt-2 pl-4 sm:pl-20">
                            <button onClick={(e) => handleExternalClick(e, track.title, 'Spotify', track.links.spotify)} className="flex items-center space-x-2 text-white/50 hover:text-[#1DB954] transition-colors group/link outline-none">
                              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.84.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.239.54-.959.72-1.559.3z"/>
                              </svg>
                              <span className="text-[10px] tracking-widest uppercase font-medium">Spotify</span>
                            </button>
                            <button onClick={(e) => handleExternalClick(e, track.title, 'Apple Music', track.links.apple)} className="flex items-center space-x-2 text-white/50 hover:text-[#fa243c] transition-colors group/link outline-none">
                              <Music2 className="w-5 h-5 fill-current" />
                              <span className="text-[10px] tracking-widest uppercase font-medium">Apple Music</span>
                            </button>
                            {track.links.youtube && (
                              <button onClick={(e) => handleExternalClick(e, track.title, 'YouTube', track.links.youtube)} className="flex items-center space-x-2 text-white/50 hover:text-[#FF0000] transition-colors group/link outline-none">
                                <Youtube className="w-5 h-5 fill-current" />
                                <span className="text-[10px] tracking-widest uppercase font-medium">YouTube</span>
                              </button>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}

                {/* Metal Project Now Playing */}
                <div className="pt-8 w-full mt-4 flex flex-col space-y-6">
                  <div className="flex items-center justify-between w-full border-b border-white/10 pb-4">
                    <h2 className="text-[10px] md:text-xs font-sans font-medium text-teal-400 tracking-[0.4em] uppercase flex items-center">
                      <Play className="w-3 h-3 md:w-4 md:h-4 text-teal-400 mr-2 md:mr-3 fill-current" />
                      NOW PLAYING
                    </h2>
                    <h2 className="text-[10px] md:text-xs font-sans font-medium text-white/50 tracking-[0.4em] uppercase">
                      METAL PROJECT
                    </h2>
                  </div>

                  <motion.button 
                    onClick={(e) => handleExternalClick(e, 'Futurescape 1000x', 'YouTube', 'https://www.youtube.com/watch?v=EQP5RO1JjfM&list=RDEQP5RO1JjfM&start_radio=1')}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between border-b border-white/10 pb-4 hover:border-white/50 transition-colors w-full outline-none text-left"
                  >
                    <div className="flex items-baseline space-x-4 sm:space-x-8">
                      <span className="text-[10px] text-teal-400/80 font-mono tracking-widest opacity-0">06</span>
                      <span className="text-base sm:text-lg md:text-2xl text-slate-200 font-light tracking-wide group-hover:text-white transition-colors break-words flex items-center gap-3">
                        Futurescape 1000x
                        <span className="text-[8px] md:text-[10px] tracking-widest bg-white/10 text-white/80 px-2 py-0.5 rounded-sm uppercase whitespace-nowrap hidden sm:block">Bonus Track</span>
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 sm:mt-0 pl-8 sm:pl-0">
                       <span className="text-[10px] sm:text-xs text-white/40 tracking-[0.3em] font-light group-hover:text-white/70 transition-colors hidden sm:block">
                        フューチャースケープ
                      </span>
                       <span className="text-[9px] sm:hidden text-white/30 tracking-[0.2em] font-light mt-1">
                        フューチャースケープ
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-teal-400 transition-colors hidden sm:block" />
                    </div>
                  </motion.button>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Kept intentionally empty to preserve desktop spacing/minimalism */}
          <div className="lg:col-span-5 hidden lg:block pointer-events-none"></div>

        </div>
      </motion.div>

      {/* External Link Prompt Modal - Portaled to avoid stacking context limits */}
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
                  You're about to open <span className="text-teal-400 font-medium">"{promptData.song}"</span> on <span className="font-semibold text-white">{promptData.platform}</span>. Would you like to play it in a new window and stay on the site, or move to the platform?
                </p>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => {
                      setPlayerData({ 
                        song: promptData.song, 
                        platform: promptData.platform, 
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

      {/* Mini Player Floating Widget - Portaled to bypass local stacking contexts */}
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
                       {playerData.song}
                     </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }} className="text-white/40 hover:text-white transition-colors" aria-label={isMinimized ? "Maximize" : "Minimize"}>
                      {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); setPlayerData(null); }} className="text-white/40 hover:text-red-400 transition-colors" aria-label="Close">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {/* Embed container - compresses to 1px height but remains functionally active to play music */}
                <div className={`w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden bg-black ${isMinimized ? 'h-[1px] opacity-0' : 'h-[200px] lg:h-[180px] opacity-100'}`}>
                  <iframe 
                    src={playerData.embedUrl} 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    allowFullScreen 
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                    loading="lazy"
                    title={`${playerData.song} on ${playerData.platform}`}
                    className="w-full h-full object-cover min-h-[180px]"
                  ></iframe>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
