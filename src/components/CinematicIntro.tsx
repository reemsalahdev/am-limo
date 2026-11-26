import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const VIDEO_PATH =
  '/videos/Hailuo_Video_Ultra realistic cinematic POV _537753714582032387.mp4';

// إعداد عدد الإطارات التي سيتم استخراجها لتشغيل الـ Animation بسلاسة
const TOTAL_FRAMES = 90; 

interface CinematicIntroProps {
  onProgress?: (p: number) => void;
  onReady?: () => void;
}

const CinematicIntro = ({ onProgress, onReady }: CinematicIntroProps) => {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;

    let triggerInstance: ScrollTrigger | null = null;
    const images: HTMLImageElement[] = [];
    let isCancelled = false;

    // ─── Set fixed internal resolution for canvas to preserve 16:9 aspect ratio
    // CSS object-cover will handle the responsive cropping perfectly on mobile
    canvas.width = 1920;
    canvas.height = 1080;

    // ─── Safely load frames with iOS Safari timeout and memory optimization ───
    const loadFramesAsImages = async () => {
      const isMobileOrIOS = /iPad|iPhone|iPod|Android/i.test(navigator.userAgent) || ('ontouchstart' in window && window.innerWidth < 1024);
      
      // Safety timeout (max 2 seconds) so page NEVER hangs on iPhone/Safari
      const fallbackTimer = setTimeout(() => {
        if (!isCancelled && isLoading) {
          setIsLoading(false);
          onReady?.();
        }
      }, 2000);

      try {
        const video = document.createElement('video');
        video.src = VIDEO_PATH;
        video.muted = true;
        video.playsInline = true;
        video.preload = 'metadata';

        // Load video metadata with a strict 1.5s timeout for mobile safari
        const metadataLoaded = await Promise.race([
          new Promise<boolean>((resolve) => {
            video.onloadedmetadata = () => resolve(true);
            video.onerror = () => resolve(false);
          }),
          new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 1200))
        ]);

        if (!metadataLoaded || isCancelled) {
          clearTimeout(fallbackTimer);
          setIsLoading(false);
          onReady?.();
          return;
        }

        const duration = video.duration || 5;
        // Reduce frames on mobile/iOS to prevent canvas WebProcess memory crashes
        const frameCount = isMobileOrIOS ? 30 : TOTAL_FRAMES;
        const frameDuration = duration / frameCount;
        let loadedCount = 0;

        for (let i = 0; i < frameCount; i++) {
          if (isCancelled) break;
          
          const targetTime = Math.min(i * frameDuration, duration);
          video.currentTime = targetTime;

          const seekSuccess = await Promise.race([
            new Promise<boolean>((resolve) => {
              const onSeeked = () => {
                video.removeEventListener('seeked', onSeeked);
                resolve(true);
              };
              video.addEventListener('seeked', onSeeked);
            }),
            new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 300))
          ]);

          if (!seekSuccess && isMobileOrIOS) {
            // Mobile Safari throttled seeking - break early and show content
            break;
          }

          const tempCanvas = document.createElement('canvas');
          tempCanvas.width = isMobileOrIOS ? 960 : 1280;
          tempCanvas.height = isMobileOrIOS ? 540 : 720;
          const tempCtx = tempCanvas.getContext('2d');
          tempCtx?.drawImage(video, 0, 0, tempCanvas.width, tempCanvas.height);

          const img = new Image();
          img.src = tempCanvas.toDataURL('image/jpeg', 0.75);
          images[i] = img;

          loadedCount++;
          const pct = Math.round((loadedCount / frameCount) * 100);
          setLoadProgress(pct);
          onProgress?.(pct);
        }
      } catch (err) {
        console.warn('Cinematic intro video load fallback:', err);
      } finally {
        clearTimeout(fallbackTimer);
        setIsLoading(false);
        onReady?.();
        if (images.length > 0) {
          setupTrigger(images);
        }
      }
    };

    // ─── GSAP ScrollTrigger Setup ──────────────
    const setupTrigger = (imgArray: HTMLImageElement[]) => {
      const SCROLL_PX = 4000;
      let currentFrameIndex = 0;

      if (imgArray[0] && imgArray[0].complete) {
        ctx2d.drawImage(imgArray[0], 0, 0, canvas.width, canvas.height);
      }

      triggerInstance = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: `+=${SCROLL_PX}`,
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => {
          const progress = self.progress;
          const frameIndex = Math.min(
            Math.floor(progress * (imgArray.length - 1)),
            imgArray.length - 1
          );

          if (frameIndex !== currentFrameIndex && imgArray[frameIndex]) {
            currentFrameIndex = frameIndex;
            const currentImg = imgArray[currentFrameIndex];
            if (currentImg && currentImg.complete) {
              ctx2d.clearRect(0, 0, canvas.width, canvas.height);
              ctx2d.drawImage(currentImg, 0, 0, canvas.width, canvas.height);
            }
          }

          if (scrollIndicatorRef.current) {
            scrollIndicatorRef.current.style.opacity = progress > 0.02 ? '0' : '1';
          }
        },
      });
    };

    loadFramesAsImages();

    return () => {
      isCancelled = true;
      triggerInstance?.kill();
    };
  }, []);

  const handleSkip = () => {
    window.scrollTo({ top: 5500, behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full bg-black overflow-hidden"
    >
      {/* شاشة التحميل أثناء معالجة الإطارات */}
      {isLoading && (
        <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center text-white gap-4">
          <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
          <p className="font-heading tracking-[0.2em] text-sm">
            LOADING CINEMATIC EXPERIENCE ({loadProgress}%)
          </p>
        </div>
      )}

      {/* Canvas يعرض الإطارات بسلاسة مطلقة مع الحفاظ على الأبعاد الأصلية للفيديو */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Cinematic vignette — top only */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent pointer-events-none z-10" />

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        style={{ transition: 'opacity 0.4s' }}
        className="absolute z-30 bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <p className="text-white/90 font-heading text-sm tracking-[0.3em] uppercase drop-shadow-lg">
          Scroll to Enter
        </p>
        <div className="w-7 h-11 border-2 border-white/40 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white rounded-full animate-bounce" />
        </div>
      </div>

      {/* Skip button */}
      <button
        onClick={handleSkip}
        className="absolute z-30 bottom-10 right-6 md:right-12 text-white/60 hover:text-white text-sm uppercase tracking-widest font-heading border border-white/20 hover:border-white/50 px-5 py-2 rounded-full backdrop-blur-md transition-all"
      >
        Skip ›
      </button>
    </section>
  );
};

export default CinematicIntro;
