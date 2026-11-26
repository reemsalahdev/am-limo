import React, { useState } from 'react';
import { Play, X, Film } from 'lucide-react';

const VIDEO_PATH = '/videos/Hailuo_Video_Ultra realistic cinematic POV _537753714582032387.mp4';

const SideVideoWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Side Video Thumbnail Badge - Stacked Below WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3 transition-transform hover:scale-105 duration-300">
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-3 bg-white/95 dark:bg-dark-900/90 border border-amber-500/40 dark:border-gold-500/30 hover:border-amber-600 dark:hover:border-gold-400 p-2.5 pr-4 rounded-full shadow-2xl backdrop-blur-md text-slate-900 dark:text-white transition-all hover:shadow-amber-500/20 dark:hover:shadow-gold-500/20"
          aria-label="Watch Video Preview"
        >
          {/* Animated Glow Effect */}
          <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-500 to-gold-400 opacity-25 group-hover:opacity-50 blur transition duration-300 pointer-events-none" />

          {/* Play Icon Circle */}
          <div className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-gold-400 flex items-center justify-center text-slate-950 shadow-md group-hover:scale-110 transition-transform">
            <Play size={18} className="fill-current ml-0.5" />
          </div>

          {/* Text Label */}
          <div className="relative text-left">
            <p className="text-[11px] font-bold tracking-wider text-amber-700 dark:text-gold-400 uppercase">
              Watch Preview
            </p>
            <p className="text-xs font-semibold text-slate-800 dark:text-white/90">
              Cinematic Intro
            </p>
          </div>
        </button>
      </div>

      {/* Video Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-dark-950 border border-gold-500/40 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-dark-900">
              <div className="flex items-center gap-2 text-gold-400 font-heading text-sm uppercase tracking-wider font-bold">
                <Film size={18} />
                <span>amlemo.com - Video Presentation</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Close video"
              >
                <X size={20} />
              </button>
            </div>

            {/* Video Player Container */}
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <video
                src={VIDEO_PATH}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SideVideoWidget;
