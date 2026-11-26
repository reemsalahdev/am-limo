import React, { useEffect, useState } from 'react';
import { siteConfig } from '../config';

interface SplashScreenProps {
  onFinish?: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Start fade out animation after 1.5 seconds
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 1600);

    // Completely unmount after fade out finishes (2.1 seconds total)
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
      if (onFinish) onFinish();
    }, 2100);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [onFinish]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0F19] text-white transition-all duration-700 ease-in-out pointer-events-none ${
        isFadingOut ? 'opacity-0 scale-105 filter blur-sm' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background ambient lighting */}
      <div className="absolute w-[400px] h-[400px] bg-amber-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        
        {/* Glowing Logo Circle */}
        <div className="relative mb-6">
          {/* Animated Gold Ring Glow */}
          <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-amber-500 via-gold-400 to-amber-600 opacity-40 blur-md animate-spin" style={{ animationDuration: '6s' }} />

          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-dark-900 border-2 border-gold-400/60 p-4 flex items-center justify-center shadow-2xl backdrop-blur-md">
            <img
              src={siteConfig.logoPath}
              alt={siteConfig.companyName}
              className="w-full h-full object-contain animate-float"
            />
          </div>
        </div>

        {/* Company Name */}
        <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-[0.2em] uppercase text-white mb-2">
          {siteConfig.companyName}
        </h1>

        {/* Animated Gold Line Divider */}
        <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent my-3 animate-pulse" />

        {/* Subtitle Tagline */}
        <p className="text-xs font-semibold tracking-[0.35em] text-gold-300/90 uppercase font-mono mt-1">
          Luxury Transfer · Belgium
        </p>

        {/* Smooth Loader Bar */}
        <div className="w-48 h-1 bg-slate-800 rounded-full mt-8 overflow-hidden relative">
          <div className="h-full bg-gradient-to-r from-amber-500 via-gold-400 to-amber-600 rounded-full animate-shimmer w-full" />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
