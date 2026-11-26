import React, { useState, useEffect, useRef } from 'react';
import { X, Calendar, Clock, Car, User, Phone, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '../config';
import LocationInput from './LocationInput';

const BookingModal = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const todayDate = new Date().toISOString().split('T')[0];

  // Listen for global open event
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('openBookingModal', handleOpen);
    return () => window.removeEventListener('openBookingModal', handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [isOpen]);

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (modalRef.current && !modalRef.current.contains(target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Use Geoapify formatted_address when available; fall back to raw input value.
    const fromAddress = formData.get('from_formatted_address') || formData.get('from');
    const toAddress = formData.get('to_formatted_address') || formData.get('to');

    // Include selected coordinates in the WhatsApp message.
    const fromLat = formData.get('from_lat');
    const fromLng = formData.get('from_lng');
    const toLat = formData.get('to_lat');
    const toLng = formData.get('to_lng');
    const fromCoords = fromLat && fromLng ? ` (${fromLat},${fromLng})` : '';
    const toCoords = toLat && toLng ? ` (${toLat},${toLng})` : '';

    const message = `Hello ${siteConfig.companyName}, I would like to request a transfer:\n- From: ${fromAddress}${fromCoords}\n- To: ${toAddress}${toCoords}\n- Date: ${formData.get('date')}\n- Time: ${formData.get('time')}\n- Car Type: ${formData.get('carType')}\n- Name: ${formData.get('name')}\n- Phone: ${formData.get('phone')}`;

    const encodedMessage = encodeURIComponent(message);
    const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanNumber}?text=${encodedMessage}`, '_blank');
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Pill Button to open Modal (Left side) */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label={t('nav.bookNow')}
        className="fixed bottom-6 left-6 z-50 group flex items-center gap-3 bg-[#B00B32] hover:bg-[#8e0828] text-white px-6 py-3.5 rounded-full shadow-[0_8px_25px_rgba(176,11,50,0.5)] hover:shadow-[0_12px_35px_rgba(176,11,50,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer border border-white/20"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-[#B00B32]/30 rounded-full blur-md group-hover:blur-lg transition-all duration-300" />

        {/* Car Icon */}
        <Car size={22} className="relative z-10 stroke-[2.2] transition-transform group-hover:-translate-y-0.5" />

        {/* Text */}
        <span className="relative z-10 text-sm md:text-base font-serif tracking-widest font-bold uppercase whitespace-nowrap drop-shadow-sm">
          {t('nav.bookNow')}
        </span>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4 bg-slate-950/75 backdrop-blur-md transition-opacity">
          <div
            ref={modalRef}
            className="relative my-auto w-full max-w-lg max-h-[calc(100vh-2rem)] bg-white dark:bg-[#2E2529] border border-[#D5BE97] dark:border-[#C4A676]/40 rounded-3xl shadow-2xl overflow-hidden transform transition-all text-slate-900 dark:text-white"
          >
            {/* Header */}
            <div className="bg-[#F9F6F0] dark:bg-[#221C1E] px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#9E1B32] dark:text-[#F6C547]">Instant Reservation</p>
                <h3 className="text-xl font-heading font-extrabold tracking-wide text-slate-900 dark:text-white">{t('nav.bookNow')}</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <X size={22} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleBookingSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">

              {/* Pickup Location — Google Places Autocomplete (Belgium only) */}
              <LocationInput id="modal_from_input" name="from" placeholder={t('form.from')} allowGPS={true} />

              {/* Dropoff Location — Google Places Autocomplete (Belgium only) */}
              <LocationInput id="modal_to_input" name="to" placeholder={t('form.to')} allowGPS={false} />

              {/* Date & Time */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1 group">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9E1B32] dark:text-[#F6C547] transition-colors pointer-events-none z-10" size={18} />
                  <input type="date" name="date" required min={todayDate} className="input-luxury" />
                </div>
                <div className="relative flex-1 group">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9E1B32] dark:text-[#F6C547] transition-colors pointer-events-none z-10" size={18} />
                  <input type="time" name="time" required className="input-luxury" />
                </div>
              </div>

              {/* Car Type Select */}
              <div className="relative group">
                <Car className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9E1B32] dark:text-[#F6C547] transition-colors pointer-events-none z-10" size={18} />
                <select name="carType" required defaultValue="" className="select-luxury">
                  <option value="" disabled className="bg-white dark:bg-[#352B30] text-slate-500 dark:text-slate-400">{t('form.carType')}</option>
                  <option value="Economic" className="bg-white dark:bg-[#352B30] text-slate-900 dark:text-white">{t('form.economic')}</option>
                  <option value="Van" className="bg-white dark:bg-[#352B30] text-slate-900 dark:text-white">{t('form.van')}</option>
                  <option value="VIP" className="bg-white dark:bg-[#352B30] text-slate-900 dark:text-white">{t('form.vip')}</option>
                </select>
              </div>

              {/* Name */}
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9E1B32] dark:text-[#F6C547] transition-colors pointer-events-none z-10" size={18} />
                <input type="text" name="name" required placeholder={t('form.name')} className="input-luxury" />
              </div>

              {/* Phone */}
              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9E1B32] dark:text-[#F6C547] transition-colors pointer-events-none z-10" size={18} />
                <input type="tel" name="phone" required placeholder={t('form.phone')} className="input-luxury" />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 hover:from-emerald-500 hover:to-green-600 text-white font-extrabold text-base py-4 rounded-xl transition-all shadow-[0_4px_20px_rgba(16,185,129,0.35)] hover:shadow-[0_6px_25px_rgba(16,185,129,0.5)] active:scale-[0.99] flex justify-center items-center gap-3 mt-3"
              >
                <MessageCircle size={22} />
                <span>{t('form.submit')}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default BookingModal;
