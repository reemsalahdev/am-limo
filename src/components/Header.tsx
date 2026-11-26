import React, { useState, useEffect } from 'react';
import { siteConfig } from '../config';
import { useTranslation } from 'react-i18next';
import { Phone, Sun, Moon, Menu, X, Globe } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Header = () => {
  const { i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close mobile menu on screen resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'How It Works', href: '#how' },
    { name: 'Services', href: '#services' },
    { name: 'Fleet', href: '#fleet' },
  ];

  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' },
    { code: 'nl', label: 'NL' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Header Backdrop */}
      <div className="absolute inset-0 bg-white/95 dark:bg-[#221C1E]/95 backdrop-blur-xl border-b border-slate-200 dark:border-[#C4A676]/30 shadow-md transition-colors duration-300" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-12 py-3 sm:py-3.5 flex justify-between items-center">

        {/* ── Logo & Brand ── */}
        <a href="#" className="flex items-center gap-2 sm:gap-3 group shrink-0">
          <img
            src={siteConfig.logoPath}
            alt={siteConfig.companyName}
            className="h-8 sm:h-10 w-auto object-contain transition-transform group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-heading text-base sm:text-xl md:text-2xl font-bold tracking-widest text-[#9E1B32] dark:text-[#F6C547] uppercase transition-colors">
              amlemo.com
            </span>
            <div className="h-0.5 w-full bg-gradient-to-r from-[#9E1B32] via-amber-500 to-transparent dark:from-[#F6C547] dark:to-transparent rounded-full" />
          </div>
        </a>

        {/* ── Desktop Center Navigation Links ── */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navLinks.map(item => (
            <a
              key={item.name}
              href={item.href}
              className="relative text-xs tracking-[0.2em] text-slate-900 dark:text-slate-100 hover:text-[#9E1B32] dark:hover:text-[#F6C547] font-extrabold uppercase transition-colors py-1 group"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#9E1B32] dark:bg-[#F6C547] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* ── Action Controls & Mobile Trigger ── */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Desktop Dual Pill Theme Switcher (lg and up) */}
          <button
            onClick={toggleTheme}
            className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-slate-200 dark:bg-[#352B30] border border-slate-300 dark:border-[#C4A676]/40 shadow-inner transition-all hover:scale-105"
            aria-label="Toggle Theme"
            title="Toggle Light or Dark Mode"
          >
            <div
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold transition-all ${theme === 'light'
                ? 'bg-[#9E1B32] text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400'
                }`}
            >
              <Sun size={14} className={theme === 'light' ? 'text-white' : 'text-slate-400'} />
              <span>Light</span>
            </div>
            <div
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold transition-all ${theme === 'dark'
                ? 'bg-[#F6C547] text-slate-950 shadow-md'
                : 'text-slate-600 dark:text-slate-400'
                }`}
            >
              <Moon size={14} className={theme === 'dark' ? 'text-slate-950' : 'text-slate-400'} />
              <span>Dark</span>
            </div>
          </button>

          {/* Mobile Quick Theme Toggle (Icon only on mobile) */}
          <button
            onClick={toggleTheme}
            className="lg:hidden p-2 rounded-xl bg-slate-200 dark:bg-[#352B30] text-slate-900 dark:text-[#F6C547] border border-slate-300 dark:border-[#C4A676]/40 shadow-sm transition-all active:scale-95"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={18} className="text-[#9E1B32]" /> : <Sun size={18} className="text-[#F6C547]" />}
          </button>

          {/* Desktop Language Selector (lg and up) */}
          <div className="hidden lg:flex items-center gap-1 bg-slate-200 dark:bg-[#352B30] p-1 rounded-xl border border-slate-300 dark:border-[#C4A676]/40 shadow-inner">
            {languages.map(lng => {
              const isActive = i18n.language === lng.code;
              return (
                <button
                  key={lng.code}
                  onClick={() => i18n.changeLanguage(lng.code)}
                  className={`text-xs font-extrabold tracking-wider uppercase px-3 py-1 rounded-lg transition-all ${isActive
                    ? 'bg-[#9E1B32] text-white dark:bg-[#F6C547] dark:text-slate-950 shadow-md scale-105'
                    : 'text-slate-800 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-dark-700 hover:text-[#9E1B32] dark:hover:text-white'
                    }`}
                >
                  {lng.label}
                </button>
              );
            })}
          </div>

          {/* Desktop Direct Call Button */}
          <a
            href={`tel:+${siteConfig.whatsappNumber.replace(/\D/g, '')}`}
            className="hidden lg:flex items-center gap-2 bg-[#9E1B32] hover:bg-[#821327] text-white dark:bg-[#F6C547] dark:hover:bg-amber-300 dark:text-slate-950 px-4 py-2 rounded-xl text-xs font-extrabold tracking-wider transition-all uppercase shadow-md hover:shadow-lg"
          >
            <Phone size={14} className="shrink-0" />
            <span>Call Us</span>
          </a>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-[#9E1B32] text-white dark:bg-[#F6C547] dark:text-slate-950 shadow-md transition-all active:scale-95 flex items-center justify-center"
            aria-label="Toggle Mobile Menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>

      {/* ── Mobile Navigation Drawer (Full Height Overlay) ── */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[54px] sm:top-[61px] bottom-0 z-40 bg-white/98 dark:bg-[#221C1E]/98 backdrop-blur-2xl border-t border-slate-200 dark:border-[#C4A676]/30 flex flex-col justify-between p-6 overflow-y-auto transition-all animate-in fade-in duration-200">

          <div className="flex flex-col gap-6">
            {/* Nav Links */}
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E1B32] dark:text-[#F6C547] px-1">
                Navigation
              </span>
              {navLinks.map(item => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-base font-extrabold tracking-wider text-slate-900 dark:text-slate-100 hover:text-[#9E1B32] dark:hover:text-[#F6C547] uppercase py-3 px-4 rounded-xl bg-slate-100/80 dark:bg-[#2E2529]/80 border border-slate-200/50 dark:border-[#C4A676]/20 transition-all active:scale-[0.98]"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Language Selector in Mobile Drawer */}
            <div className="flex flex-col gap-2 pt-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E1B32] dark:text-[#F6C547] px-1 flex items-center gap-1.5">
                <Globe size={13} />
                Language / اللغة
              </span>
              <div className="grid grid-cols-3 gap-2 bg-slate-100 dark:bg-[#2E2529] p-1.5 rounded-xl border border-slate-200 dark:border-[#C4A676]/20">
                {languages.map(lng => {
                  const isActive = i18n.language === lng.code;
                  return (
                    <button
                      key={lng.code}
                      onClick={() => i18n.changeLanguage(lng.code)}
                      className={`py-2.5 text-xs font-extrabold tracking-wider uppercase rounded-lg transition-all ${isActive
                        ? 'bg-[#9E1B32] text-white dark:bg-[#F6C547] dark:text-slate-950 shadow-md'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-[#352B30]'
                        }`}
                    >
                      {lng.code === 'en' ? 'English' : lng.code === 'fr' ? 'Français' : 'Nederlands'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Theme Selector in Mobile Drawer */}
            <div className="flex flex-col gap-2 pt-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E1B32] dark:text-[#F6C547] px-1">
                Appearance / المظهر
              </span>
              <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-[#2E2529] p-1.5 rounded-xl border border-slate-200 dark:border-[#C4A676]/20">
                <button
                  onClick={() => { if (theme !== 'light') toggleTheme(); }}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-extrabold transition-all ${theme === 'light'
                    ? 'bg-[#9E1B32] text-white shadow-md'
                    : 'text-slate-700 dark:text-slate-300'
                    }`}
                >
                  <Sun size={15} />
                  <span>Light Mode</span>
                </button>
                <button
                  onClick={() => { if (theme !== 'dark') toggleTheme(); }}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-extrabold transition-all ${theme === 'dark'
                    ? 'bg-[#F6C547] text-slate-950 shadow-md'
                    : 'text-slate-700 dark:text-slate-300'
                    }`}
                >
                  <Moon size={15} />
                  <span>Dark Mode</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Action Call Button */}
          <div className="pt-6 mt-4 border-t border-slate-200 dark:border-[#C4A676]/30">
            <a
              href={`tel:+${siteConfig.whatsappNumber.replace(/\D/g, '')}`}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-center gap-3 bg-[#9E1B32] hover:bg-[#821327] text-white dark:bg-[#F6C547] dark:hover:bg-amber-300 dark:text-slate-950 px-6 py-3.5 rounded-xl text-xs font-extrabold tracking-wider transition-all uppercase shadow-lg active:scale-[0.98]"
            >
              <Phone size={16} />
              <span>Call Us Now (+{siteConfig.whatsappNumber.replace(/\D/g, '')})</span>
            </a>
          </div>

        </div>
      )}
    </header>
  );
};

export default Header;
