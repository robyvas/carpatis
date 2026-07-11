/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, ArrowUp, Send, CheckCircle } from 'lucide-react';

interface FooterProps {
  setView: (view: string) => void;
}

export default function Footer({ setView }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Programmatic live check for opening hours: Luni-Vineri 07:00-16:00
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      // Adjust to Romania timezone if needed, but simple local check is robust too
      const day = now.getDay(); // 0 is Sunday, 6 is Saturday
      const hour = now.getHours();
      
      const isWeekday = day >= 1 && day <= 5;
      const isWorkingHour = hour >= 7 && hour < 16;
      
      setIsOpen(isWeekday && isWorkingHour);
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (viewId: string) => {
    setView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-wood text-bg-cream/90 pt-16 pb-8 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-6">
            <div className="flex flex-col items-start">
              <span className="font-serif text-2xl font-black tracking-widest text-brand-red-light">
                CARPATIS
              </span>
              <span className="text-[8px] tracking-[0.38em] font-sans font-bold text-white/50 uppercase leading-relaxed mt-1">
                Bucovina · Din 1991
              </span>
            </div>
            <p className="text-sm text-white/70 font-sans leading-relaxed">
              De peste 30 de ani păstrăm neatins meșteșugul afumării mezelurilor pe lemn de esență tare. O afacere de familie clădită pe respect, rețete curate și tradiție bucovineană autentică.
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <span className={`inline-block w-2.5 h-2.5 rounded-full animate-pulse ${isOpen ? 'bg-green-500' : 'bg-amber-500'}`} />
              <span className="text-xs font-semibold tracking-wider uppercase">
                {isOpen ? 'DESCHIS ACUM (Fabrică & Magazin)' : 'ÎNCHIS ACUM (L–V 07:00–16:00)'}
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white tracking-wide mb-6">
              Meniu Rapid
            </h3>
            <ul className="space-y-3 text-sm font-sans">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="hover:text-brand-red-light transition-colors text-white/80 cursor-pointer"
                >
                  Acasă
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('products')}
                  className="hover:text-brand-red-light transition-colors text-white/80 cursor-pointer"
                >
                  Catalogul de Produse
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="hover:text-brand-red-light transition-colors text-white/80 cursor-pointer"
                >
                  Povestea Noastră
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('stores')}
                  className="hover:text-brand-red-light transition-colors text-white/80 cursor-pointer"
                >
                  Puncte de Vânzare
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('blog')}
                  className="hover:text-brand-red-light transition-colors text-white/80 cursor-pointer"
                >
                  Rețete & Blog SEO
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="hover:text-brand-red-light transition-colors text-white/80 cursor-pointer"
                >
                  Formular Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white tracking-wide mb-6">
              Contacte Directe
            </h3>
            <ul className="space-y-4 text-sm font-sans text-white/80">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-brand-red-light shrink-0 mt-0.5" />
                <span>Str. Mirăuți nr. 72, Suceava, Cod 720003, România</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-brand-red-light shrink-0" />
                <span>0230 217 767 / 0230 522 724</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-brand-red-light shrink-0" />
                <span>office@carpatis.ro</span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock size={18} className="text-brand-red-light shrink-0 mt-0.5" />
                <div>
                  <p>Luni–Vineri: 07:00–16:00</p>
                  <p className="text-white/40">Sâmbătă–Duminică: Închis</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Separator */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/50 font-sans">
          
          {/* Copyright Info */}
          <div className="text-center md:text-left space-y-1 mb-4 md:mb-0">
            <p>© {new Date().getFullYear()} S.C. CARPATIS S.R.L. Toate drepturile rezervate.</p>
            <p className="text-[10px] text-white/30">CUI: RO729191 | Registrul Comerțului: J33/1991/1991 | Sediul: Str. Mirăuți 72, Suceava</p>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center space-x-6">
            <span className="text-[11px] uppercase tracking-widest font-semibold hover:text-white transition-colors">
              GUST AUTENTIC DIN 1991
            </span>
            <button
              onClick={scrollToTop}
              className="bg-brand-red hover:bg-brand-red-light text-white p-2.5 rounded-full transition-all duration-300 transform hover:-translate-y-1 focus:outline-none cursor-pointer"
              aria-label="Sari la început"
            >
              <ArrowUp size={16} />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
