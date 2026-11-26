import React from 'react';
import { siteConfig } from '../config';
import { MessageCircle, Phone } from 'lucide-react';

const Footer = () => {
  const clean = siteConfig.whatsappNumber.replace(/\D/g, '');

  return (
    <footer className="bg-cream-200/60 dark:bg-dark-950 border-t border-slate-300 dark:border-slate-800 transition-colors duration-300 relative overflow-hidden">
      <div className="gold-line w-full" />

      <div className="container mx-auto px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={siteConfig.logoPath} alt={siteConfig.companyName} className="h-10 w-auto object-contain" />
              <span className="font-heading text-xl font-bold tracking-widest text-slate-900 dark:text-white uppercase">{siteConfig.companyName}</span>
            </div>
            <p className="text-slate-700 dark:text-slate-300 text-sm font-normal leading-relaxed max-w-xs">
              Premium airport transfer and chauffeur services across Belgium & Brussels — available 24/7.
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="section-label mb-4">Services</p>
            <ul className="space-y-2.5">
              {['Airport Transfers (Zaventem & Charleroi)', 'VIP Limousine Chauffeur', 'Business Executive Travel', 'Group Luxury Transfers', 'Hotel & Private Pickups'].map(s => (
                <li key={s}>
                  <span className="text-slate-700 dark:text-slate-300 text-sm font-medium hover:text-crimson-600 dark:hover:text-champagne-400 transition-colors cursor-pointer">
                    • {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="section-label mb-4">Contact & Reservation</p>
            <div className="space-y-3">
              <a href={`https://wa.me/${clean}`} target="_blank" rel="noreferrer"
                className="flex items-center gap-3 text-slate-800 dark:text-slate-200 hover:text-crimson-600 dark:hover:text-champagne-400 transition-colors font-semibold">
                <MessageCircle size={18} className="text-crimson-600 dark:text-champagne-400 flex-shrink-0" />
                <span>WhatsApp Live Booking</span>
              </a>
              <a href={`tel:+${clean}`}
                className="flex items-center gap-3 text-slate-800 dark:text-slate-200 hover:text-crimson-600 dark:hover:text-champagne-400 transition-colors font-semibold">
                <Phone size={18} className="text-crimson-600 dark:text-champagne-400 flex-shrink-0" />
                <span>{siteConfig.whatsappNumber}</span>
              </a>
            </div>

            {/* CTA Button */}
            <a href={`https://wa.me/${clean}`} target="_blank" rel="noreferrer"
              className="btn-luxury inline-flex items-center gap-2 mt-6 px-6 py-3.5 rounded-xl text-xs font-bold shadow-lg">
              <MessageCircle size={16} />
              Book Transfer via WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="gold-line mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-slate-700 dark:text-slate-400 text-xs tracking-wider font-medium">
          <p>© {new Date().getFullYear()} {siteConfig.companyName} Belgium. All rights reserved.</p>
          <p className="font-mono text-xs font-bold text-crimson-700 dark:text-champagne-400">PREMIUM · PUNCTUAL · 24/7</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
