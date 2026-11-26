import React, { useState } from 'react';
import { Calendar, Clock, Car, User, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { siteConfig } from '../config';
import Header from '../components/Header';
import LocationInput from '../components/LocationInput';

const BookingPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState('');

  const todayDate = new Date().toISOString().split('T')[0];
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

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
  };

  return (
    <div className="h-screen w-full overflow-hidden relative flex items-center justify-center font-sans bg-dark-900 text-white selection:bg-gold-500 selection:text-white">
      <Header />

      {/* Button to switch to Full Site */}
      <button
        onClick={() => navigate('/full')}
        className="absolute bottom-6 right-6 z-50 bg-dark-800/80 hover:bg-dark-700 backdrop-blur-md border border-gold-500/30 text-white px-6 py-3 rounded-full flex items-center gap-2 transition-all shadow-lg hover:border-gold-500/80"
      >
        <span>Discover Full Website</span>
        <ArrowRight size={18} className="text-gold-400" />
      </button>

      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-10" />
        <img
          src="https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=2070&auto=format&fit=crop"
          alt="Belgium Airport"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 w-full max-w-lg bg-dark-900/90 border border-gold-500/30 rounded-2xl shadow-2xl overflow-hidden mx-4 flex flex-col max-h-[90vh]">
        <div className="bg-gradient-to-r from-gold-600 to-gold-400 p-5 flex justify-center items-center text-dark-900 shrink-0">
          <h3 className="text-2xl font-heading font-bold uppercase tracking-wider">{t('nav.bookNow')}</h3>
        </div>

        <form onSubmit={handleBookingSubmit} className="p-6 space-y-4 overflow-y-auto custom-scrollbar flex-1">
          <LocationInput id="from_input" name="from" placeholder={t('form.from')} allowGPS={true} />
          <LocationInput id="to_input" name="to" placeholder={t('form.to')} />

          <div className="flex gap-4">
            <div className="relative flex-1 group/input">
              <Calendar className="absolute left-4 top-3.5 text-gold-500/70" size={20} />
              <input type="date" name="date" required min={todayDate} onChange={(e) => setSelectedDate(e.target.value)} className="w-full bg-dark-800/80 border border-dark-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-gold-500/50 text-white" />
            </div>
            <div className="relative flex-1 group/input">
              <Clock className="absolute left-4 top-3.5 text-gold-500/70" size={20} />
              <input type="time" name="time" required min={selectedDate === todayDate ? currentTime : undefined} className="w-full bg-dark-800/80 border border-dark-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-gold-500/50 text-white" />
            </div>
          </div>

          <div className="relative group/input">
            <Car className="absolute left-4 top-3.5 text-gold-500/70" size={20} />
            <select name="carType" required defaultValue="" className="w-full bg-dark-800/80 border border-dark-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-gold-500/50 text-white appearance-none cursor-pointer">
              <option value="" disabled>{t('form.carType')}</option>
              <option value="Economic">{t('form.economic')}</option>
              <option value="Van">{t('form.van')}</option>
              <option value="VIP">{t('form.vip')}</option>
            </select>
          </div>

          <div className="relative group/input">
            <User className="absolute left-4 top-3.5 text-gold-500/70" size={20} />
            <input type="text" name="name" required placeholder={t('form.name')} className="w-full bg-dark-800/80 border border-dark-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-gold-500/50 text-white placeholder-gray-400" />
          </div>

          <div className="relative group/input">
            <Phone className="absolute left-4 top-3.5 text-gold-500/70" size={20} />
            <input type="tel" name="phone" required placeholder={t('form.phone')} className="w-full bg-dark-800/80 border border-dark-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-gold-500/50 text-white placeholder-gray-400" />
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold text-lg py-4 rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] flex justify-center items-center gap-3 mt-4">
            <MessageCircle size={24} />
            {t('form.submit')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingPage;
