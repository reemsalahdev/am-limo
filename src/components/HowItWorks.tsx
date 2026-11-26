import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Car, MessageCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: '01', icon: MapPin },
  { num: '02', icon: Car },
  { num: '03', icon: MessageCircle },
];

const HowItWorks = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.how-header > *',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        }
      );
      gsap.utils.toArray<HTMLElement>('.how-step').forEach((step) => {
        gsap.fromTo(step,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: step, start: 'top 85%' }
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="how" ref={sectionRef} className="py-28 bg-[#F9F6F0] dark:bg-[#221C1E] transition-colors duration-300 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[#9E1B32]/5 dark:bg-amber-500/10 blur-[220px] pointer-events-none" />

      <div className="container mx-auto px-8 lg:px-16 relative z-10">
        {/* Header */}
        <div className="how-header text-center mb-20 max-w-3xl mx-auto">
          <p className="section-label mb-3 text-sm tracking-[0.3em] text-[#9E1B32] dark:text-[#F6C547]">Simple Process</p>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
            {t('how.title')}
          </h2>
          <p className="text-slate-800 dark:text-slate-200 text-lg font-semibold mt-4 max-w-xl mx-auto">
            Book your private transfer across Belgium in 3 simple and quick steps.
          </p>
          <div className="mt-6 mx-auto w-24 h-1.5 bg-gradient-to-r from-[#9E1B32] to-amber-500 dark:from-[#F6C547] dark:to-amber-500 rounded-full" />
        </div>

        {/* Steps */}
        <div className="how-steps grid lg:grid-cols-3 gap-10 relative max-w-6xl mx-auto">
          {steps.map(({ num, icon: Icon }, idx) => (
            <div key={num} className="how-step bg-white dark:bg-[#2E2529] border border-[#D5BE97] dark:border-[#C4A676]/30 rounded-3xl p-10 flex flex-col items-center text-center group hover:border-[#9E1B32] dark:hover:border-[#F6C547] hover:shadow-2xl transition-all duration-300 relative overflow-hidden">

              <span className="font-heading text-9xl leading-none font-black text-slate-200 dark:text-slate-700/25 absolute top-3 right-5 select-none pointer-events-none group-hover:text-[#9E1B32]/10 dark:group-hover:text-[#F6C547]/20 transition-colors">
                {num}
              </span>

              <div className="w-20 h-20 rounded-2xl bg-[#F9F6F0] dark:bg-[#221C1E] border border-[#9E1B32]/30 dark:border-[#C4A676]/40 p-5 flex items-center justify-center mb-8 relative transition-all duration-300 shadow-md group-hover:scale-110">
                <Icon size={34} className="text-[#9E1B32] dark:text-[#F6C547]" strokeWidth={1.75} />
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 group-hover:text-[#9E1B32] dark:group-hover:text-[#F6C547] transition-colors tracking-wide z-10 relative">
                {t(`how.${idx + 1}`)}
              </h3>

              <p className="text-slate-800 dark:text-slate-200 text-base font-semibold leading-relaxed max-w-xs mx-auto z-10 relative">
                {idx === 0 && 'Enter your pickup and drop-off locations in Belgium.'}
                {idx === 1 && 'Choose your preferred vehicle (Economy, Van, VIP).'}
                {idx === 2 && 'Confirm directly via WhatsApp — 24/7 instant response.'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
