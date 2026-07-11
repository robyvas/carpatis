/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Building,
  Sparkles,
  MessageSquare
} from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate premium API request with spring feedback
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General',
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="bg-bg-cream min-h-screen pt-32 sm:pt-36 lg:pt-40 pb-16 selection:bg-brand-red selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red block font-display">DIALOG DESCHIS</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-black tracking-tight text-brand-wood mt-2 leading-tight">
            Intră în <span className="italic font-normal text-brand-red font-serif">Legătură</span> Cu Noi
          </h1>
          <p className="text-brand-wood/70 font-sans mt-3 text-sm sm:text-base leading-relaxed">
            Fie că ești client fidel, un nou magazin dornic de distribuție regională sau pur și simplu vrei să ne transmiți un gând, scrie-ne și îți răspundem bucuros.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Contact Details & Map (Glassmorphic) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Contacts Info Box */}
            <div className="bg-white/40 backdrop-blur-md border border-brand-wood/10 p-8 rounded-3xl shadow-xl space-y-6">
              <h2 className="font-serif text-xl font-black text-brand-wood border-b border-brand-wood/5 pb-4 flex items-center space-x-2">
                <Building className="text-brand-red" size={20} />
                <span>Sediul Central Carpatis</span>
              </h2>

              <ul className="space-y-5 text-sm font-sans text-brand-wood/80">
                <li className="flex items-start space-x-3.5">
                  <div className="p-1.5 rounded-full bg-brand-red/5 text-brand-red mt-0.5 shrink-0">
                    <MapPin size={14} />
                  </div>
                  <div>
                    <span className="block font-extrabold text-brand-wood">Adresă Fabrică:</span>
                    <span className="text-xs">Str. Mirăuți nr. 72, Suceava, Cod 720003, România</span>
                  </div>
                </li>
                
                <li className="flex items-start space-x-3.5">
                  <div className="p-1.5 rounded-full bg-brand-red/5 text-brand-red mt-0.5 shrink-0">
                    <Phone size={14} />
                  </div>
                  <div>
                    <span className="block font-extrabold text-brand-wood">Contact Secretariat:</span>
                    <span className="text-xs block">0230 217 767 / 0230 522 724</span>
                  </div>
                </li>

                <li className="flex items-start space-x-3.5">
                  <div className="p-1.5 rounded-full bg-brand-red/5 text-brand-red mt-0.5 shrink-0">
                    <Mail size={14} />
                  </div>
                  <div>
                    <span className="block font-extrabold text-brand-wood">Email Corespondență:</span>
                    <span className="text-xs">office@carpatis.ro</span>
                  </div>
                </li>

                <li className="flex items-start space-x-3.5">
                  <div className="p-1.5 rounded-full bg-brand-red/5 text-brand-red mt-0.5 shrink-0">
                    <Clock size={14} />
                  </div>
                  <div>
                    <span className="block font-extrabold text-brand-wood">Program de lucru Fabrică:</span>
                    <p className="text-xs">Luni–Vineri: 07:00–16:00</p>
                    <p className="text-[10px] text-brand-wood/40 mt-0.5">Sâmbătă–Duminică: Închis pentru dezinfectare igienică</p>
                  </div>
                </li>
              </ul>

              <div className="border-t border-brand-wood/5 pt-5 text-[10px] text-brand-wood/50 space-y-1 font-mono">
                <div className="flex items-center space-x-1">
                  <span>CUI: RO729191</span>
                  <span>|</span>
                  <span>Reg. Com: J33/1991/1991</span>
                </div>
                <p className="font-sans uppercase font-extrabold text-[9px] tracking-wider text-brand-wood/40">Nume Juridic: S.C. CARPATIS S.R.L.</p>
              </div>

            </div>

            {/* Quick Map Frame (Rounded layout) */}
            <div className="bg-white border border-brand-wood/10 rounded-3xl overflow-hidden shadow-xl h-[240px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2685.297312151121!2d26.2691!3d47.6412!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4734fc5ceffffff9%3A0x67396a6dfb0f7ab1!2sStrada%20Mir%C4%83u%C8%9Bi%2072%2C%20Suceava!5e0!3m2!1sro!2sro!4v1700000000000!5m2!1sro!2sro"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sediul S.C. CARPATIS S.R.L."
              ></iframe>
            </div>

          </div>

          {/* Column 2: Interactive message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-brand-wood/10 p-8 sm:p-10 rounded-3xl shadow-xl">
              
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div 
                    key="success-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12 space-y-4"
                  >
                    <div className="inline-flex p-4 bg-brand-forest/10 rounded-full text-brand-forest">
                      <CheckCircle2 size={48} className="animate-bounce" />
                    </div>
                    <h3 className="font-serif text-2xl font-black text-brand-wood">Mesaj Trimis cu Succes!</h3>
                    <p className="text-xs sm:text-sm text-brand-wood/70 font-sans max-w-md mx-auto leading-relaxed">
                      Îți mulțumim că ai contactat S.C. CARPATIS S.R.L. Mesajul tău a fost înregistrat direct în secretariatul nostru din Suceava. Un reprezentant te va contacta în maximum 24 de ore lucrătoare.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 bg-brand-red hover:bg-brand-red-light text-white text-xs uppercase font-extrabold tracking-widest px-6 py-3.5 rounded-full transition-all cursor-pointer shadow-md"
                    >
                      Trimite Un Alt Mesaj
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="active-form"
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                  >
                    <div className="flex items-center space-x-2 border-b border-brand-wood/5 pb-4">
                      <MessageSquare className="text-brand-red" size={20} />
                      <h2 className="font-serif text-xl font-black text-brand-wood">
                        Trimite un mesaj scris direct
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-[10px] uppercase font-bold tracking-widest text-brand-wood/50 font-sans block">
                          Nume Complet
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Numele dumneavoastră..."
                          className="w-full bg-white border border-brand-wood/10 text-brand-wood text-xs py-3 px-4 rounded-full focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all shadow-sm"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-[10px] uppercase font-bold tracking-widest text-brand-wood/50 font-sans block">
                          Adresă Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="adresa@email.com..."
                          className="w-full bg-white border border-brand-wood/10 text-brand-wood text-xs py-3 px-4 rounded-full focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all shadow-sm"
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label htmlFor="phone" className="text-[10px] uppercase font-bold tracking-widest text-brand-wood/50 font-sans block">
                          Telefon Contact (opțional)
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="07xx xxx xxx..."
                          className="w-full bg-white border border-brand-wood/10 text-brand-wood text-xs py-3 px-4 rounded-full focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all shadow-sm"
                        />
                      </div>

                      {/* Subject */}
                      <div className="space-y-1.5">
                        <label htmlFor="subject" className="text-[10px] uppercase font-bold tracking-widest text-brand-wood/50 font-sans block">
                          Subiect Dialog
                        </label>
                        <select
                          id="subject"
                          value={formData.subject}
                          onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                          className="w-full bg-white border border-brand-wood/10 text-brand-wood text-xs py-3 px-4 rounded-full focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all shadow-sm cursor-pointer"
                        >
                          <option value="General">Informații Generale</option>
                          <option value="Distributie">Distribuție și Magazine</option>
                          <option value="Sugestii">Sugestii și Reclamații</option>
                          <option value="Cariere">Angajări / Cariere</option>
                        </select>
                      </div>

                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-[10px] uppercase font-bold tracking-widest text-brand-wood/50 font-sans block">
                        Mesajul Dumneavoastră
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={6}
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="Scrieți mesajul aici..."
                        className="w-full bg-white border border-brand-wood/10 text-brand-wood text-xs py-3 px-4 rounded-2xl focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all resize-none shadow-sm"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-forest hover:bg-brand-forest-light text-bg-cream text-[10px] uppercase font-extrabold tracking-widest py-4 rounded-full transition-all cursor-pointer shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Se transmite către secretariat...</span>
                      ) : (
                        <>
                          <Send size={12} />
                          <span>Trimite Mesajul Către Fabrică</span>
                        </>
                      )}
                    </motion.button>

                    <div className="flex items-center space-x-2 pt-3 text-[10px] text-brand-wood/50 border-t border-brand-wood/5 font-sans">
                      <ShieldCheck size={14} className="text-brand-forest shrink-0" />
                      <span>S.C. CARPATIS S.R.L. garantează protecția strictă a datelor conform normelor RGPD.</span>
                    </div>

                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
