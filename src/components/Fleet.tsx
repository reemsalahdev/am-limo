import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Users, Briefcase, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cars = [
  {
    key: 'economic' as const,
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=2250&auto=format&fit=crop',
    passengers: 3, luggage: 2,
    tag: 'Economy Class',
  },
  {
    key: 'van' as const,
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=2250&auto=format&fit=crop',
    passengers: 7, luggage: 7,
    tag: 'Business Van',
  },
  {
    key: 'vip' as const,
    image: 'https://images.unsplash.com/photo-1632245889029-e406faaa34cd?q=80&w=2250&auto=format&fit=crop',
    passengers: 3, luggage: 2,
    tag: 'VIP Luxury Suite',
  },
];

const Fleet = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.fleet-header > *',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        }
      );
      gsap.utils.toArray<HTMLElement>('.fleet-card').forEach((card) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 85%' }
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleBookVehicle = (vehicleType: string) => {
    const msg = `Hello ${siteConfig.companyName}, I'd like to inquire about booking the ${vehicleType} for a transfer in Belgium.`;
    const clean = siteConfig.whatsappNumber.replace(/\D/g, '');
    window.open(`https://wa.me/${clean}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="fleet" ref={sectionRef} className="py-28 bg-[#F9F6F0] dark:bg-[#221C1E] transition-colors duration-300 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-[#9E1B32]/5 dark:bg-amber-500/10 rounded-full blur-[200px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-8 lg:px-16 relative z-10">
        {/* Header */}
        <div className="fleet-header flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <p className="section-label mb-3 text-sm tracking-[0.3em] text-[#9E1B32] dark:text-[#F6C547]">Our Premium Fleet</p>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {t('fleet.title')}
            </h2>
          </div>
          <p className="text-slate-800 dark:text-slate-200 text-base sm:text-lg font-semibold max-w-md leading-relaxed bg-white/90 dark:bg-[#2E2529]/90 p-5 rounded-2xl border border-[#D5BE97] dark:border-[#C4A676]/30 shadow-md backdrop-blur-md">
            Every vehicle is professionally maintained, sanitized, and driven by certified multilingual chauffeurs across Belgium.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="fleet-grid grid lg:grid-cols-3 gap-10">
          {cars.map((car, i) => (
            <div key={car.key} className="fleet-card group relative overflow-hidden rounded-3xl bg-white dark:bg-[#2E2529] border border-[#D5BE97] dark:border-[#C4A676]/30 hover:border-[#9E1B32] dark:hover:border-[#F6C547] transition-all duration-300 shadow-xl hover:shadow-2xl flex flex-col justify-between">

              <div>
                {/* Image Container */}
                <div className="relative h-72 sm:h-80 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#2E2529] via-transparent to-transparent z-10 transition-colors duration-300" />
                  <img
                    src={car.image}
                    alt={t(`fleet.${car.key}.title`)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  {/* Tag Badge */}
                  <div className="absolute top-5 left-5 z-20 flex items-center gap-2 bg-[#F9F6F0]/95 dark:bg-[#221C1E]/95 border border-[#9E1B32]/40 dark:border-[#F6C547]/40 px-4 py-2 rounded-full backdrop-blur-md shadow-lg">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#9E1B32] dark:bg-[#F6C547] animate-pulse" />
                    <span className="text-xs font-extrabold tracking-widest text-[#9E1B32] dark:text-[#F6C547] uppercase">{car.tag}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 sm:p-9 relative z-20">
                  <span className="absolute top-8 right-8 font-heading text-5xl font-extrabold text-slate-200 dark:text-slate-700/30 select-none">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <h3 className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white mb-3 group-hover:text-[#9E1B32] dark:group-hover:text-[#F6C547] transition-colors">
                    {t(`fleet.${car.key}.title`)}
                  </h3>
                  <p className="text-slate-800 dark:text-slate-200 text-base font-semibold mb-8 leading-relaxed">
                    {t(`fleet.${car.key}.desc`)}
                  </p>

                  {/* Specs */}
                  <div className="flex items-center gap-8 pt-6 border-t border-slate-200 dark:border-slate-800 mb-6">
                    <div className="flex items-center gap-2.5 text-slate-900 dark:text-slate-100 text-sm font-extrabold">
                      <Users size={18} className="text-[#9E1B32] dark:text-[#F6C547]" />
                      <span>{car.passengers} Passengers</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-slate-900 dark:text-slate-100 text-sm font-extrabold">
                      <Briefcase size={18} className="text-[#9E1B32] dark:text-[#F6C547]" />
                      <span>{car.luggage} Bags</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Book Button */}
              <div className="px-8 pb-8 pt-0 z-20">
                <button
                  onClick={() => handleBookVehicle(car.tag)}
                  className="w-full py-3.5 px-5 rounded-xl border border-[#9E1B32]/40 dark:border-[#F6C547]/40 text-[#9E1B32] dark:text-[#F6C547] font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 group-hover:bg-[#9E1B32] dark:group-hover:bg-[#F6C547] group-hover:text-white dark:group-hover:text-slate-950 transition-all duration-300 shadow-sm"
                >
                  <span>Select & Book Vehicle</span>
                  <ArrowRight size={16} />
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
