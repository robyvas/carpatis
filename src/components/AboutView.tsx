/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, 
  ShieldCheck, 
  Heart, 
  History, 
  Flame, 
  Scale, 
  Map, 
  Leaf, 
  Sparkles,
  CalendarDays,
  UtensilsCrossed,
  Hourglass
} from 'lucide-react';

const TIMELINE_EVENTS = [
  {
    year: '1991',
    title: 'Primul Cazan pe Strada Mirăuți',
    description: 'O familie inimoasă din Suceava deschide un atelier modest de mezelărie. Primele rețete de Salam de Casă și Cârnați Trandafir sunt legate manual cu sfoară de cânepă și afumate la foc de lemn de fag.',
    badge: 'Fondare',
    icon: Flame,
    color: '#ea580c'
  },
  {
    year: '2005',
    title: 'Standardizare HACCP & Modernizare',
    description: 'Pentru a asigura o siguranță alimentară deplină, atelierul este restructurat. Implementăm primele linii de vacuumare și turnurile de cărămidă sunt recalibrate pentru precizie termică, fără a altera procesul fumului rustic.',
    badge: 'Calitate',
    icon: ShieldCheck,
    color: '#059669'
  },
  {
    year: '2014',
    title: 'Extinderea Rețelei în Moldova',
    description: 'Inaugurăm primele noastre magazine de desfacere în Iași și Botoșani. Preparatele noastre proaspăt afumate încep să fie livrate direct de la fabrica din Suceava de 3 ori pe săptămână.',
    badge: 'Dezvoltare',
    icon: Map,
    color: '#b45309'
  },
  {
    year: '2021',
    title: '30 de Ani de Tradiție Neîntreruptă',
    description: 'Aniversăm trei decenii de mândrie locală și independență ca afacere de familie integrată românească. Brandul Carpatis devine sinonim cu mezelul cinstit în întreaga regiune a Moldovei.',
    badge: 'Aniversare',
    icon: Award,
    color: '#dc2626'
  },
  {
    year: 'Prezent',
    title: 'Tehnologie Nouă, Suflet Artizanal',
    description: 'Fabrica respectă cele mai exigente certificări europene ISO 22000. Îmbinăm mașinile sterile moderne cu condimentarea exclusiv manuală și afumarea de lungă durată pe jar de fag uscat.',
    badge: 'Inovație',
    icon: Sparkles,
    color: '#8b5cf6'
  }
];

export default function AboutView() {
  const [activeEventIndex, setActiveEventIndex] = useState(0);

  return (
    <div className="bg-bg-cream min-h-screen selection:bg-brand-red selection:text-white">
      
      {/* 1. Editorial Header Section */}
      <section className="relative pt-36 sm:pt-44 lg:pt-48 pb-28 bg-brand-wood text-bg-cream overflow-hidden">
        {/* Ambient Overlay Layer */}
        <div className="absolute inset-0 opacity-25 bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center mix-blend-luminosity" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.15),transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-wood via-brand-wood/90 to-transparent" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red-light block font-display"
          >
            GENEZA CARPATIS
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, type: 'spring' }}
            className="font-serif text-4xl sm:text-6xl md:text-7.5xl font-black tracking-tight text-white leading-tight"
          >
            Istorie Scrisă cu <span className="italic font-normal text-brand-red-light font-serif">Gust și Fum</span> din 1991
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-bg-cream/70 font-sans mt-4 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
          >
            De peste trei decenii, transformăm rețetele bunicilor bucovineni în standarde de excelență națională. Păstrăm intactă dragostea pentru carne curată.
          </motion.p>
        </div>
      </section>

      {/* 2. Main Narrative & Bento Credentials */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Story Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-2 text-brand-red text-xs uppercase font-extrabold tracking-wider bg-brand-red/5 px-3.5 py-1.5 rounded-full border border-brand-red/10">
                  <History size={14} />
                  <span>Povestea Noastră de Moștenire</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4.5xl font-black tracking-tight text-brand-wood leading-tight">
                  Din inima Bucovinei, direct pe masa ta.
                </h2>
              </div>

              <div className="space-y-4 text-brand-wood/80 font-sans leading-relaxed text-sm sm:text-base">
                <p>
                  S.C. CARPATIS S.R.L. s-a născut în anul 1991 ca un mic atelier de mezelărie în cartierul vechi al Sucevei. Fondată ca o afacere integrată de familie, misiunea noastră inițială a fost simplă: să recuperăm gustul onest, natural și robust al mezelurilor pe care bunicii noștri le pregăteau cu sfințenie de sărbători.
                </p>
                <p>
                  Într-o perioadă în care restul pieței făcea trecerea la injectarea cărnii cu apă și fosfați pentru creșterea artificială a volumului și greutății, noi am ales drumul cel greu. Am refuzat să adăugăm amidon din cartofi în compoziția salamurilor noastre, am lăsat deoparte stabilizatorii de sinteză și am investit tot ce aveam în selectarea celei mai bune cărni și în turnuri mari de afumare din cărămidă.
                </p>
                <p>
                  Această perseverență s-a transformat în semnătura noastră de brand. Fumul obținut exclusiv din lemn uscat de fag de esență tare este amprenta sub care mezelurile noastre își dezvoltă aroma caracteristică.
                </p>
                <p>
                  Astăzi, deși fabrica noastră respectă cele mai exigente standarde europene de siguranță alimentară, procesul nostru a rămas profund legat de artizanat. Condimentarea cărnii se face manual de către maeștrii noștri măcelari, iar legarea cu sfoară de cânepă și zvântarea pe parcursul a mai multor zile sunt procese sacre pe care nu le vom industrializa niciodată.
                </p>
              </div>
            </div>

            {/* Side Image with credentials block */}
            <div className="lg:col-span-5 space-y-8">
              <div className="relative group">
                <div className="absolute inset-0 bg-brand-red rounded-2xl transform translate-x-3 translate-y-3 -z-10 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-500" />
                <div className="overflow-hidden border border-brand-wood/10 rounded-2xl shadow-xl relative">
                  <img
                    src="https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600"
                    alt="Salamuri maturate Carpatis"
                    className="w-full h-[320px] object-cover filter contrast-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-brand-forest text-bg-cream text-[9px] uppercase font-bold tracking-widest px-3.5 py-1.5 rounded-lg shadow-md font-sans">
                    Suceava, România
                  </div>
                </div>
              </div>

              {/* Quick Credentials Widget (Glassmorphic) */}
              <div className="bg-white/40 backdrop-blur-md p-6 sm:p-8 border border-brand-wood/10 rounded-2xl shadow-xl space-y-4">
                <h3 className="font-serif text-lg font-black text-brand-wood">Garanția de Familie Carpatis</h3>
                <ul className="space-y-4 text-xs text-brand-wood/80 font-sans">
                  <li className="flex items-start space-x-3">
                    <div className="p-1 rounded-full bg-brand-forest/10 text-brand-forest mt-0.5 shrink-0">
                      <ShieldCheck size={14} />
                    </div>
                    <span><strong>100% Proveniență Locală:</strong> Carne proaspătă provenită exclusiv din ferme românești sigure și controlate sanitar.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="p-1 rounded-full bg-brand-forest/10 text-brand-forest mt-0.5 shrink-0">
                      <Leaf size={14} />
                    </div>
                    <span><strong>Fără Amidon de Volum:</strong> Rețete curate, lăsate să scadă natural în greutate, sigure pentru digestie.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="p-1 rounded-full bg-brand-forest/10 text-brand-forest mt-0.5 shrink-0">
                      <Flame size={14} />
                    </div>
                    <span><strong>Fum Natural de Lemn:</strong> Nu folosim coloranți sintetici sau agent chimic de afumare lichidă industrială.</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* NEW: 3. Dynamic Interactive Chronological Timeline (WOW ELEMENT) */}
      <section className="bg-bg-clay py-24 border-t border-b border-brand-wood/5 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red block font-display">ISTORIC ARTIZANAL</span>
            <h2 className="font-serif text-3xl sm:text-4.5xl font-black tracking-tight text-brand-wood mt-2 leading-none">
              Cronologia Familiei <span className="italic font-normal text-brand-red font-serif">Carpatis</span>
            </h2>
            <p className="text-brand-wood/60 font-sans mt-3 text-sm leading-relaxed">
              Fă o incursiune în timp și vezi cum s-a consolidat brandul nostru de la un simplu cazan de fierte pe strada Mirăuți, la standardul modern de astăzi.
            </p>
          </div>

          {/* Interactive timeline bar (horizontal indicators for tablet/desktop) */}
          <div className="relative mb-12 max-w-4xl mx-auto">
            {/* Background Line */}
            <div className="absolute left-4 right-4 sm:left-10 sm:right-10 top-1/2 -translate-y-1/2 h-1 bg-brand-wood/10 rounded-full z-0" />
            
            <div className="relative z-10 flex justify-between items-center px-2">
              {TIMELINE_EVENTS.map((evt, idx) => {
                const isActive = activeEventIndex === idx;
                const IconComponent = evt.icon;
                return (
                  <button
                    key={evt.year}
                    onClick={() => setActiveEventIndex(idx)}
                    className="flex flex-col items-center focus:outline-none cursor-pointer group"
                  >
                    {/* Circle Indicator */}
                    <motion.div
                      animate={{
                        scale: isActive ? 1.25 : 1,
                        backgroundColor: isActive ? evt.color : '#ffffff',
                        borderColor: isActive ? evt.color : 'rgba(33,19,13,0.15)'
                      }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full border-2 flex items-center justify-center shadow-lg cursor-pointer ${
                        isActive ? 'text-white' : 'text-brand-wood/60 group-hover:text-brand-red'
                      }`}
                    >
                      <IconComponent size={isActive ? 18 : 16} />
                    </motion.div>
                    
                    {/* Year Label */}
                    <span className={`text-[10px] sm:text-xs font-mono font-bold mt-2.5 uppercase tracking-widest ${
                      isActive ? 'text-brand-wood scale-110 font-black' : 'text-brand-wood/40'
                    }`}>
                      {evt.year}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive display terminal */}
          <div className="max-w-3xl mx-auto min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEventIndex}
                initial={{ opacity: 0, y: 15, filter: 'blur(3px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -15, filter: 'blur(3px)' }}
                transition={{ type: 'spring', damping: 25, stiffness: 140 }}
                className="bg-white border border-brand-wood/10 p-6 sm:p-10 rounded-3xl shadow-xl flex flex-col sm:flex-row justify-between items-stretch gap-6"
              >
                <div className="space-y-4 flex-grow">
                  <div className="flex items-center space-x-2">
                    <span 
                      className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-white px-2.5 py-1 rounded-md shadow-sm"
                      style={{ backgroundColor: TIMELINE_EVENTS[activeEventIndex].color }}
                    >
                      {TIMELINE_EVENTS[activeEventIndex].badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-brand-wood/40">Anul {TIMELINE_EVENTS[activeEventIndex].year}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-black text-brand-wood">
                    {TIMELINE_EVENTS[activeEventIndex].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-wood/80 font-sans leading-relaxed">
                    {TIMELINE_EVENTS[activeEventIndex].description}
                  </p>
                </div>

                <div 
                  className="w-1.5 rounded-full shrink-0 hidden sm:block" 
                  style={{ backgroundColor: TIMELINE_EVENTS[activeEventIndex].color }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 4. Brand Values with spring zoom layouts */}
      <section className="py-24 bg-bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red">CE NE GHIDEAZĂ</span>
            <h2 className="font-serif text-3xl sm:text-4.5xl font-black tracking-tight text-brand-wood mt-1">
              Valorile Noastre Fundamentale
            </h2>
            <p className="text-brand-wood/60 font-sans mt-3 text-sm leading-relaxed">
              La Carpatis, respectăm un cod etic nescris, dar pe care fiecare mezelar îl are în suflet în fiecare zi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Value 1 */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-2xl border border-brand-wood/5 shadow-sm text-center space-y-4"
            >
              <div className="inline-flex p-3.5 bg-brand-red/5 rounded-full text-brand-red shadow-inner">
                <Heart size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-wood">Respect de Familie</h3>
              <p className="text-xs text-brand-wood/70 font-sans leading-relaxed">
                Ne tratăm angajații ca pe membrii familiei noastre, iar clienții cu respectul cuvenit oaspeților noștri de onoare. De aceea vindem doar preparate sănătoase pe care le punem și noi pe masa copiilor noștri.
              </p>
            </motion.div>

            {/* Value 2 */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-2xl border border-brand-wood/5 shadow-sm text-center space-y-4"
            >
              <div className="inline-flex p-3.5 bg-brand-forest/5 rounded-full text-brand-forest shadow-inner">
                <Scale size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-wood">Corectitudine și Cinstire</h3>
              <p className="text-xs text-brand-wood/70 font-sans leading-relaxed">
                Cântarul nostru e mereu cinstit, iar etichetele noastre nu au litere minuscule ascunse. Nu punem în galantare produse injectate pentru a crește forțat gramajul; gustul autentic cere o zvântare corectă.
              </p>
            </motion.div>

            {/* Value 3 */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-2xl border border-brand-wood/5 shadow-sm text-center space-y-4"
            >
              <div className="inline-flex p-3.5 bg-brand-red/5 rounded-full text-brand-red shadow-inner">
                <Map size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-wood">Mândria Bucovinei</h3>
              <p className="text-xs text-brand-wood/70 font-sans leading-relaxed">
                Reprezentăm cu mândrie tradițiile gastronomice din Suceava în toată regiunea Moldovei. Rețetele noastre integrează faimosul meșteșug al conservării cărnii moștenit de la maeștrii bucovineni.
              </p>
            </motion.div>

          </div>

        </div>
      </section>

      {/* 5. Certifications & Quality standards (Frosted Glass Layout) */}
      <section className="py-24 bg-bg-clay/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-brand-wood/10 rounded-3xl p-8 sm:p-12 bg-white/70 backdrop-blur-md shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-7 space-y-4">
              <div className="flex items-center space-x-1.5 text-brand-red text-xs font-bold uppercase tracking-wider">
                <ShieldCheck size={16} />
                <span>Standarde Alimentare Europene</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-black text-brand-wood leading-tight">
                Tehnologie modernă, meșteșug neschimbat.
              </h3>
              <p className="text-xs sm:text-sm text-brand-wood/75 font-sans leading-relaxed">
                Fabrica noastră din Suceava a fost complet restructurată pentru a obține toate autorizațiile sanitar-veterinare europene de funcționare. Am implementat sistemul de management al siguranței alimentare HACCP și standardele internaționale de igienă ISO 22000.
              </p>
              <p className="text-xs text-brand-wood/55 font-sans leading-relaxed">
                Aceasta înseamnă că preparatele sunt fierte, zvântate și ambalate în medii 100% sterile de o curățenie chirurgicală, asigurând o durabilitate optimă a produselor în mod natural, fără a folosi conservanți toxici.
              </p>
            </div>

            <div className="md:col-span-5 grid grid-cols-2 gap-3.5">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/80 backdrop-blur-sm p-4 border border-brand-wood/5 text-center rounded-2xl shadow-sm"
              >
                <span className="block font-serif text-3xl font-black text-brand-red">ISO</span>
                <span className="block text-[10px] font-sans uppercase font-bold tracking-wider text-brand-wood/50 mt-1">22000:2018</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/80 backdrop-blur-sm p-4 border border-brand-wood/5 text-center rounded-2xl shadow-sm"
              >
                <span className="block font-serif text-3xl font-black text-brand-red">HACCP</span>
                <span className="block text-[10px] font-sans uppercase font-bold tracking-wider text-brand-wood/50 mt-1">SIGURANȚĂ ALIM.</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/80 backdrop-blur-sm p-4 border border-brand-wood/5 text-center rounded-2xl shadow-sm"
              >
                <span className="block font-serif text-3xl font-black text-brand-red">C.E.</span>
                <span className="block text-[10px] font-sans uppercase font-bold tracking-wider text-brand-wood/50 mt-1">SĂNĂTATE RO</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/80 backdrop-blur-sm p-4 border border-brand-wood/5 text-center rounded-2xl shadow-sm"
              >
                <span className="block font-serif text-3xl font-black text-brand-red">100%</span>
                <span className="block text-[10px] font-sans uppercase font-bold tracking-wider text-brand-wood/50 mt-1">TRADIȚIONAL</span>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
