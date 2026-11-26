import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Zap, Clock, Star } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: Star, num: 1 },
  { icon: ShieldCheck, num: 2 },
  { icon: Clock, num: 3 },
  { icon: Zap, num: 4 },
];

const Features = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.feat-badge, .feat-title, .feat-line',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        }
      );
      gsap.utils.toArray<HTMLElement>('.feat-card').forEach((card) => {
        gsap.fromTo(card,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 85%' }
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-28 bg-[#F9F6F0] dark:bg-[#221C1E] transition-colors duration-300 relative overflow-hidden">
      {/* Ambient Lighting */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#9E1B32]/5 dark:bg-amber-500/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="dot-grid absolute inset-0 opacity-20 pointer-events-none" />

      <div className="container mx-auto px-8 lg:px-16 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <p className="feat-badge section-label mb-3 text-sm tracking-[0.3em] text-[#9E1B32] dark:text-[#F6C547]">Why Choose Us</p>
          <h2 className="feat-title font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
            {t('features.title')}
          </h2>
          <p className="text-slate-800 dark:text-slate-200 text-lg font-semibold max-w-xl">
            We combine luxury vehicles, certified drivers, and transparent pricing to deliver exceptional transfer experiences across Belgium.
          </p>
          <div className="feat-line w-24 h-1.5 bg-gradient-to-r from-[#9E1B32] to-amber-500 dark:from-[#F6C547] dark:to-amber-500 rounded-full mt-6" />
        </div>

        {/* Feature Cards Grid */}
        <div className="feat-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map(({ icon: Icon, num }) => (
            <div key={num} className="feat-card bg-white dark:bg-[#2E2529] border border-[#D5BE97] dark:border-[#C4A676]/30 p-9 rounded-3xl group hover:border-[#9E1B32] dark:hover:border-[#F6C547] hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#9E1B32] dark:via-[#F6C547] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Number Watermark */}
              <span className="font-heading text-6xl font-extrabold text-slate-200 dark:text-slate-700/30 group-hover:text-[#9E1B32]/10 dark:group-hover:text-[#F6C547]/20 select-none absolute top-6 right-6 transition-all duration-300">
                {String(num).padStart(2, '0')}
              </span>

              {/* Icon Container */}
              <div className="mb-8 w-16 h-16 rounded-2xl flex items-center justify-center bg-[#F9F6F0] dark:bg-[#221C1E] border border-[#9E1B32]/30 dark:border-[#C4A676]/30 group-hover:border-[#9E1B32] dark:group-hover:border-[#F6C547] transition-all duration-300 shadow-md">
                <Icon size={30} className="text-[#9E1B32] dark:text-[#F6C547] group-hover:scale-110 transition-transform" strokeWidth={1.75} />
              </div>

              {/* Title */}
              <h3 className="font-heading text-2xl sm:text-3xl text-slate-900 dark:text-white mb-4 font-extrabold tracking-wide group-hover:text-[#9E1B32] dark:group-hover:text-[#F6C547] transition-colors">
                {t(`features.${num}.title`)}
              </h3>

              {/* Description */}
              <p className="text-slate-800 dark:text-slate-200 text-base leading-relaxed font-semibold">
                {t(`features.${num}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
