import React from 'react';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../config';

const WhatsAppButton = () => {
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, '');

  return (
    <a 
      href={`https://wa.me/${cleanNumber}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-24 right-6 z-50 group flex items-center justify-center"
      aria-label="Chat on WhatsApp"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl group-hover:bg-green-500/40 transition-all duration-500" />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-slate-900 border border-white/10 text-white text-xs font-semibold tracking-wider px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 group-hover:-translate-x-1 transition-all duration-300 whitespace-nowrap backdrop-blur-md shadow-xl">
        24/7 WhatsApp Support
      </span>

      {/* Button */}
      <div className="relative w-14 h-14 bg-gradient-to-tr from-green-600 to-green-400 rounded-full flex items-center justify-center text-white shadow-2xl transform group-hover:scale-110 transition-all duration-300 border border-white/20">
        <MessageCircle size={26} className="drop-shadow-md" />
        
        {/* Pulse Ring */}
        <div className="absolute inset-0 rounded-full border border-green-400/50 animate-ping pointer-events-none" />
      </div>
    </a>
  );
};

export default WhatsAppButton;
