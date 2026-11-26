import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Fleet from './components/Fleet';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import SideVideoWidget from './components/SideVideoWidget';
import SplashScreen from './components/SplashScreen';
import BookingModal from './components/BookingModal';
import SEO from './components/SEO';

function App() {
  return (
    <div className="font-sans bg-[#F9F6F0] text-slate-900 dark:bg-[#221C1E] dark:text-white selection:bg-[#B00B32] selection:text-white relative min-h-screen transition-colors duration-300">
      <SEO />
      <SplashScreen />
      <div className="relative w-full overflow-x-hidden">
        <Header />
        <main>
          <Hero />
          <HowItWorks />
          <Features />
          <Fleet />
        </main>
        <Footer />
        <WhatsAppButton />
        <SideVideoWidget />
        <BookingModal />
      </div>
    </div>
  );
}

export default App;
