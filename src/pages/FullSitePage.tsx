import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import CinematicIntro from '../components/CinematicIntro';
import Features from '../components/Features';
import Fleet from '../components/Fleet';
import HowItWorks from '../components/HowItWorks';
import Footer from '../components/Footer';
import SplashScreen from '../components/SplashScreen';
import WhatsAppButton from '../components/WhatsAppButton';

const FullSitePage = () => {
  const [showSplash, setShowSplash] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="font-sans bg-dark-900 text-white selection:bg-gold-500 selection:text-white relative min-h-screen">
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : (
        <div className="relative w-full overflow-x-hidden">
          <Header />
          
          {/* Button to switch to Quick Booking */}
          <button 
            onClick={() => navigate('/')}
            className="fixed bottom-6 left-6 z-50 bg-dark-800/80 hover:bg-dark-700 backdrop-blur-md border border-gold-500/30 text-white px-6 py-3 rounded-full flex items-center gap-2 transition-all shadow-lg hover:border-gold-500/80"
          >
            <ArrowLeft size={18} className="text-gold-400" />
            <span>Quick Booking</span>
          </button>

          <main>
            <Hero />
            <CinematicIntro />
            <HowItWorks />
            <Features />
            <Fleet />
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      )}
    </div>
  );
};

export default FullSitePage;
