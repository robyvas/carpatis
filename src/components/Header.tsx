/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Sparkles, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentView: string;
  setView: (view: string) => void;
}

export default function Header({ currentView, setView }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const navItems = [
    { id: 'home', label: 'Acasă' },
    { id: 'products', label: 'Produsele Noastre' },
    { id: 'about', label: 'Despre Noi' },
    { id: 'stores', label: 'Magazine' },
    { id: 'blog', label: 'Rețete & Noutăți' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (viewId: string) => {
    setView(viewId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      id="app-header-container"
      initial={{ y: -120, opacity: 0 }}
      animate={{ 
        y: isMobile && !isScrolled && !isMobileMenuOpen ? -120 : 0, 
        opacity: isMobile && !isScrolled && !isMobileMenuOpen ? 0 : 1 
      }}
      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      className="fixed top-0 left-0 right-0 z-50 pointer-events-auto"
    >
      {/* Dynamic Top Banner */}
      <div className="bg-brand-wood text-bg-cream text-[11px] py-2 px-4 border-b border-white/5 relative z-50 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center font-sans tracking-wider">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1 hover:text-brand-red-light transition-colors">
              <Phone size={12} className="text-brand-red-light" />
              <span>0230 217 767</span>
            </span>
            <span className="flex items-center space-x-1 hover:text-brand-red-light transition-colors">
              <MapPin size={12} className="text-brand-red-light" />
              <span>Suceava, Str. Mirăuți nr. 72</span>
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Flame size={12} className="text-amber-500 animate-pulse" />
            <span className="text-white/80">Afumare artizanală pe lemn de esență tare din 1991</span>
          </div>
        </div>
      </div>

      {/* Main Premium Floating Glass Header */}
      <header
        id="app-header"
        className="py-3 px-4 sm:px-6 lg:px-8"
      >
        {/* Nav Container - morphs into floating glass capsule when scrolled */}
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          className="mx-auto flex justify-between items-center max-w-6xl bg-white/70 backdrop-blur-xl py-3 px-6 sm:px-8 rounded-full border border-white/40 shadow-[0_20px_50px_rgba(33,19,13,0.1)]"
        >
          {/* Typographic Identity Logo with glowing embers hover */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex flex-col items-start focus:outline-none cursor-pointer group text-left relative overflow-hidden"
          >
            <div className="flex items-center space-x-1">
              <span className="font-display text-2xl font-black tracking-widest text-brand-red group-hover:text-brand-wood-light transition-colors leading-none">
                CARPATIS
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-[8px] tracking-[0.38em] font-display font-bold text-brand-forest uppercase leading-relaxed mt-1">
              Bucovina · Din 1991
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-3 bg-brand-wood/[0.03] p-1.5 rounded-full border border-brand-wood/[0.03]">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative font-sans text-[11px] uppercase font-bold tracking-widest transition-all cursor-pointer px-4 py-2 rounded-full ${
                    isActive ? 'text-brand-red' : 'text-brand-wood/70 hover:text-brand-red'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  
                  {/* Premium Underpill layoutId animation */}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-white shadow-sm border border-brand-wood/5 rounded-full -z-0"
                      transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden md:flex items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick('products')}
              className="bg-brand-forest hover:bg-brand-forest-light text-bg-cream text-[10px] uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all cursor-pointer shadow-md shadow-brand-forest/10 flex items-center space-x-1"
            >
              <Flame size={12} className="text-amber-400" />
              <span>Catalog Produse</span>
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-wood hover:text-brand-red focus:outline-none p-2 cursor-pointer bg-white/40 backdrop-blur-sm rounded-full border border-white/50"
              aria-label={isMobileMenuOpen ? 'Închide meniul' : 'Deschide meniul'}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </motion.div>

        {/* Mobile Menu Overlay with Framer Motion AnimatePresence */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ type: 'spring', damping: 24, stiffness: 200 }}
              className="absolute top-[calc(100%-6px)] left-4 right-4 bg-white/95 backdrop-blur-2xl border border-white/40 shadow-[0_25px_60px_rgba(33,19,13,0.18)] rounded-[2.25rem] md:hidden overflow-hidden z-50"
            >
              <div className="px-6 py-7 space-y-3.5 max-w-lg mx-auto">
                {navItems.map((item, idx) => {
                  const isActive = currentView === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      onClick={() => handleNavClick(item.id)}
                      className={`block w-full text-center sm:text-left font-serif text-lg font-bold tracking-wide py-2.5 px-6 rounded-full transition-all ${
                        isActive
                          ? 'text-bg-cream bg-brand-red shadow-lg shadow-brand-red/10'
                          : 'text-brand-wood hover:bg-brand-clay/40 hover:text-brand-red'
                      }`}
                    >
                      {item.label}
                    </motion.button>
                  );
                })}
                <div className="pt-5 border-t border-brand-wood/10">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleNavClick('products')}
                    className="w-full text-center bg-brand-forest hover:bg-brand-forest-light text-bg-cream text-[11px] uppercase font-bold tracking-widest py-3.5 rounded-full transition-all cursor-pointer shadow-lg shadow-brand-forest/10 flex items-center justify-center space-x-2"
                  >
                    <Flame size={14} className="text-amber-400" />
                    <span>Vezi Catalogul Complet</span>
                  </motion.button>
                </div>
                <div className="flex flex-col items-center justify-center space-y-1 text-[10px] text-brand-wood/60 pt-3 text-center font-mono tracking-wider">
                  <span>S.C. CARPATIS S.R.L.</span>
                  <span>0230 217 767 · office@carpatis.ro</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </motion.div>
  );
}

