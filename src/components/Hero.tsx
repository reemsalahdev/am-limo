import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Clock, Car, User, Phone, MessageCircle, Clock3 } from 'lucide-react';
import { siteConfig } from '../config';
import LocationInput from './LocationInput';
import { useTheme } from '../context/ThemeContext';
import gsap from 'gsap';

const Hero = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const heroRef = useRef<HTMLDivElement>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const todayDate = new Date().toISOString().split('T')[0];
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const bgImage = theme === 'dark' ? '/hero-bg.jpeg' : '/Pasted image.png';

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-bg', { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 1, duration: 2, ease: 'power3.out' });
      gsap.fromTo('.hero-card', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.3, ease: 'power3.out' });
      gsap.fromTo('.hero-form', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, delay: 0.5, ease: 'back.out(1.1)' });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);

    // Use Geoapify formatted_address when available; fall back to raw input value.
    const fromAddress = f.get('from_formatted_address') || f.get('from');
    const toAddress = f.get('to_formatted_address') || f.get('to');

    // Include selected coordinates in the WhatsApp message.
    const fromLat = f.get('from_lat');
    const fromLng = f.get('from_lng');
    const toLat = f.get('to_lat');
    const toLng = f.get('to_lng');
    const fromCoords = fromLat && fromLng ? ` (${fromLat},${fromLng})` : '';
    const toCoords = toLat && toLng ? ` (${toLat},${toLng})` : '';

    const msg = `Hello ${siteConfig.companyName}, I'd like to book a transfer:\n• From: ${fromAddress}${fromCoords}\n• To: ${toAddress}${toCoords}\n• Date: ${f.get('date')}\n• Time: ${f.get('time')}\n• Vehicle: ${f.get('carType')}\n• Name: ${f.get('name')}\n• Phone: ${f.get('phone')}`;
    const clean = siteConfig.whatsappNumber.replace(/\D/g, '');
    window.open(`https://wa.me/${clean}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#F9F6F0] dark:bg-[#221C1E] transition-colors duration-300">

      {/* ── Background Image & Overlay ── */}
      <div className="absolute inset-0 z-0">
        <img
          key={bgImage}
          src={bgImage}
          alt="Premium Limousine Belgium"
          className="hero-bg absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 brightness-105 dark:brightness-85"
        />
        {/* Soft Background Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F9F6F0]/95 via-[#F9F6F0]/80 to-transparent dark:from-[#221C1E]/95 dark:via-[#221C1E]/80 dark:to-transparent z-10 transition-colors duration-300" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F9F6F0] dark:from-[#221C1E] to-transparent z-10" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 my-auto">

        {/* ── Left: High-Contrast Luxury Card Content ── */}
        <div className="hero-card flex-1 text-left max-w-2xl bg-white/92 dark:bg-[#2E2529]/92 p-8 sm:p-10 rounded-3xl border border-[#D5BE97]/60 dark:border-[#C4A676]/30 shadow-2xl backdrop-blur-xl">

          {/* Badge */}
          <div className="inline-flex items-center gap-3 mb-6 bg-[#F9F6F0] dark:bg-[#221C1E] border border-[#9E1B32]/30 dark:border-[#C4A676]/40 px-4 py-2 rounded-full shadow-sm">
            <div className="w-2.5 h-2.5 rounded-full bg-[#9E1B32] dark:bg-[#F6C547] animate-pulse" />
            <span className="text-xs font-extrabold text-[#9E1B32] dark:text-[#F6C547] uppercase tracking-wider">
              PREMIUM AIRPORT TRANSFER · BELGIUM & BRUSSELS
            </span>
          </div>

          {/* Headline - Guaranteed High Contrast */}
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-6 text-slate-900 dark:text-white drop-shadow-sm">
            {t('hero.title').split(' ').slice(0, 4).join(' ')}{' '}
            <span className="text-[#9E1B32] dark:text-[#F6C547] block not-italic">
              {t('hero.title').split(' ').slice(4).join(' ')}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-800 dark:text-slate-200 text-base sm:text-lg font-bold leading-relaxed mb-6 max-w-xl">
            {t('hero.subtitle')}
          </p>

          {/* 24/7 Availability Line */}
          <div className="inline-flex items-center gap-2.5 text-xs font-extrabold bg-[#F9F6F0] dark:bg-[#221C1E] border border-[#9E1B32]/30 dark:border-[#C4A676]/40 px-4 py-2.5 rounded-xl mb-8 shadow-sm">
            <Clock3 size={16} className="text-[#9E1B32] dark:text-[#F6C547] shrink-0" />
            <span className="text-slate-900 dark:text-[#F6C547]">{t('hero.availability')}</span>
          </div>

          {/* Stats Badges */}
          <div className="grid grid-cols-3 gap-4 max-w-md">
            {[
              { val: '24/7', label: 'Available' },
              { val: '100%', label: 'On Time' },
              { val: '3+', label: 'Vehicle Types' },
            ].map(s => (
              <div key={s.val} className="bg-[#F9F6F0] dark:bg-[#221C1E] border border-[#D5BE97]/60 dark:border-[#C4A676]/30 p-3.5 rounded-2xl text-center shadow-sm">
                <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#9E1B32] dark:text-[#F6C547]">{s.val}</div>
                <div className="text-[10px] sm:text-[11px] font-extrabold tracking-wider text-slate-800 dark:text-slate-200 uppercase mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Booking Form ── */}
        <div className="hero-form flex-1 w-full max-w-md">
          <div className="relative">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-[#9E1B32]/40 to-[#9E1B32]/20 rounded-3xl blur-xl pointer-events-none" />

            <div className="relative bg-white dark:bg-[#2E2529] border border-[#D5BE97] dark:border-[#C4A676]/40 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl">

              {/* Form header */}
              <div className="px-8 pt-7 pb-4 border-b border-slate-200 dark:border-slate-800 bg-[#F9F6F0] dark:bg-[#221C1E]">
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#9E1B32] dark:text-[#F6C547] mb-1">Instant Reservation</p>
                <h3 className="font-heading text-2xl font-extrabold text-slate-900 dark:text-white tracking-wide">Book Your Transfer</h3>
              </div>

              <form onSubmit={handleSubmit} className="px-8 py-6 space-y-4">

                {/* From Location — Google Places Autocomplete (Belgium only) */}
                <LocationInput id="hero_from_input" name="from" placeholder={t('form.from')} allowGPS={true} />

                {/* To Location — Google Places Autocomplete (Belgium only) */}
                <LocationInput id="hero_to_input" name="to" placeholder={t('form.to')} allowGPS={false} />

                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative group">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9E1B32] dark:text-[#F6C547] transition-colors" size={18} />
                    <input type="date" name="date" required min={todayDate}
                      onChange={e => setSelectedDate(e.target.value)} className="input-luxury" />
                  </div>
                  <div className="relative group">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9E1B32] dark:text-[#F6C547] transition-colors" size={18} />
                    <input type="time" name="time" required
                      min={selectedDate === todayDate ? currentTime : undefined} className="input-luxury" />
                  </div>
                </div>

                {/* Car Type */}
                <div className="relative group">
                  <Car className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9E1B32] dark:text-[#F6C547] transition-colors" size={18} />
                  <select name="carType" required defaultValue="" className="select-luxury">
                    <option value="" disabled>{t('form.carType')}</option>
                    <option value="Economic">{t('form.economic')}</option>
                    <option value="Van">{t('form.van')}</option>
                    <option value="VIP">{t('form.vip')}</option>
                  </select>
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9E1B32] dark:text-[#F6C547] transition-colors" size={18} />
                    <input type="text" name="name" required placeholder={t('form.name')} className="input-luxury" />
                  </div>
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9E1B32] dark:text-[#F6C547] transition-colors" size={18} />
                    <input type="tel" name="phone" required placeholder={t('form.phone')} className="input-luxury" />
                  </div>
                </div>

                {/* Submit */}
                <div className="pt-3">
                  <button type="submit"
                    className="btn-luxury w-full py-4 rounded-xl flex items-center justify-center gap-3 text-sm tracking-widest shadow-lg text-white font-extrabold bg-[#9E1B32] hover:bg-[#821327]">
                    <MessageCircle size={20} />
                    CONFIRM REQUEST
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Hero;
