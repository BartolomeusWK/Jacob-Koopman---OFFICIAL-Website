import React, { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Play, Youtube, Music2, Headphones, X, Minus, Maximize2 } from "lucide-react";
import { usePlayer } from "../contexts/PlayerContext";

export function Music() {
  const [expandedTrack, setExpandedTrack] = useState<string | null>(null);
  const { openPrompt } = usePlayer();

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
    openPrompt(song, platform, url);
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
    </div>
  );
}
