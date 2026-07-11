/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ScrollReveal from './ScrollReveal';
import { 
  ChevronLeft, 
  ChevronRight, 
  Quote, 
  Star, 
  Award, 
  Flame, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  Heart, 
  Sparkles, 
  Sliders, 
  UtensilsCrossed, 
  CheckCircle,
  Eye,
  Wine,
  ChefHat
} from 'lucide-react';
import { PRODUCTS, TESTIMONIALS } from '../data';

interface HomeViewProps {
  setView: (view: string) => void;
  setSelectedProduct?: (productId: string) => void;
}

const WOOD_TYPES = [
  {
    id: 'fag',
    name: 'Lemn de Fag (Beechwood)',
    description: 'Inima tradiției bucovinene. Oferă o aromă rotundă, densă și robustă care pătrunde adânc. Este lemnul de bază pentru afumarea și conservarea naturală cinstită.',
    intensity: 95,
    density: 90,
    color: '#ea580c', // Orange/Amber
    amberColor: 'from-orange-600 to-amber-700',
    pairing: 'Brânză maturată de burduf, vin roșu sec fetească neagră, hrean proaspăt.',
    products: ['Salam de Casă Bucovinean', 'Tobă de Casă Bucovineană', 'Mușchi File Carpatis'],
    sweetness: 'Sălbatică / Afumată',
    smokeColor: 'rgba(234, 88, 12, 0.08)',
  },
  {
    id: 'cires',
    name: 'Lemn de Cireș (Cherrywood)',
    description: 'Bucuria meșterului mezelar. Oferă preparatelor o tentă dulceagă-catifelată, un parfum discret fructat și o crustă vibrantă de un roșu-auriu.',
    intensity: 75,
    density: 80,
    color: '#dc2626', // Red
    amberColor: 'from-rose-600 to-red-800',
    pairing: 'Cașcaval afumat, vin rosé de rară neagră, ceapă roșie caramelizată.',
    products: ['Cârnați Trandafir', 'Ruladă de Pui Aurie', 'Cremwurști cu Piept de Pui'],
    sweetness: 'Dulceagă / Fructată',
    smokeColor: 'rgba(220, 38, 38, 0.08)',
  },
  {
    id: 'stejar',
    name: 'Lemn de Stejar (Oakwood)',
    description: 'Fum demisec puternic și elegant, cu note lemnoase adânci care amintesc de codrii multiseculari ai Bucovinei. Ideal pentru mezelurile demiseci.',
    intensity: 85,
    density: 70,
    color: '#b45309', // Brownish Amber
    amberColor: 'from-amber-700 to-amber-900',
    pairing: 'Miez de nucă, pâine neagră coaptă pe vatră, vin alb chardonnay baricat.',
    products: ['Salam Demisec Poiana'],
    sweetness: 'Nobilă / Lemnoasă',
    smokeColor: 'rgba(180, 83, 9, 0.06)',
  },
  {
    id: 'prun',
    name: 'Lemn de Prun (Plumwood)',
    description: 'O raritate gastronomică absolută. Folosit exclusiv pentru specialități fine de sărbători, oferind o dulceață unică, imposibil de replicat industrial.',
    intensity: 60,
    density: 65,
    color: '#8b5cf6', // Violet/Indigo
    amberColor: 'from-purple-600 to-indigo-800',
    pairing: 'Hrean proaspăt ras cu sfeclă roșie, mere coapte aromate, must de struguri.',
    products: ['Pastramă de Porc Afumată', 'Paté Fin de Ficat din Bucovina'],
    sweetness: 'Delicată / Fructat-Pură',
    smokeColor: 'rgba(139, 92, 246, 0.06)',
  }
];

export default function HomeView({ setView, setSelectedProduct }: HomeViewProps) {
  // Memoize static hero embers to prevent heavy recreation on every mousemove / state update
  const staticHeroEmbers = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => {
      const left = Math.random() * 100;
      return {
        id: i,
        size: Math.random() * 5 + 3,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 4,
        left,
        x1: left,
        x2: left + (Math.random() * 10 - 5),
        x3: left + (Math.random() * 15 - 7),
      };
    });
  }, []);

  // Parallax mouse position
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHoveringHero, setIsHoveringHero] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX / width - 0.5) * 24; // offset max 24px
    const y = (clientY / height - 0.5) * 24;
    setMousePos({ x, y });
  };

  // Stats counting state
  const [counts, setCounts] = useState({ years: 0, products: 0, counties: 0 });
  
  useEffect(() => {
    const duration = 1200; // ms
    const startTime = performance.now();
    let animationFrameId: number;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress * (2 - progress); // easeOutQuad

      const targetYears = new Date().getFullYear() - 1991; 
      setCounts({
        years: Math.floor(easeProgress * targetYears),
        products: Math.floor(easeProgress * 44),
        counties: Math.floor(easeProgress * 5)
      });

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Wood & Smoke Explorer State
  const [selectedWood, setSelectedWood] = useState(WOOD_TYPES[0]);
  const [isInfusing, setIsInfusing] = useState(false);
  const [smokePuffs, setSmokePuffs] = useState<{ id: number; x: number; size: number }[]>([]);

  // Matchmaker state
  const [selectedCravingId, setSelectedCravingId] = useState('rustic');

  const CRAVINGS = [
    {
      id: 'rustic',
      label: 'Robust & Grătar',
      description: 'Căutați arome puternice de jar autentic, condimente tradiționale și preparate perfecte de pus pe grătar sau de mâncat la un prânz copios în familie.',
      productName: 'Cârnați Trandafir',
      productId: 'carnati-trandafir',
      productDesc: 'Cârnați proaspeți-afumați, pregătiți din amestec proporționat de porc și vită, afumați lent cu lemn dulce de cireș și fag.',
      productImg: '/carnatitrandafir.jpg',
      sideDish: 'Hrean Bucovinean ras proaspăt cu sfeclă roșie și muștar cu boabe întregi.',
      drink: 'O bere blondă artizanală rece sau o cană de vin fiert cu feliuțe de măr.',
      tip: 'Pentru a elibera toată savoarea, rumeniți-i ușor pe grătar sau în tigaie de fontă fără ulei adăugat, lăsându-și propria grăsime nobilă.'
    },
    {
      id: 'festive',
      label: 'Salam Nobil / Platou',
      description: 'Doriți un produs fin, dens și consistent, cu o feliere perfectă pentru un platou festive de charcuterie care să vă impresioneze musafirii.',
      productName: 'Salam de Casă Bucovinean',
      productId: 'salam-de-casa',
      productDesc: 'Salamul nostru fanion, realizat după o rețetă neschimbată din 1991. Carne de porc atent fasonată, piper negru și usturoi din belșug.',
      productImg: '/salamdecasa.jpg',
      sideDish: 'Brânză de burduf maturată în coajă de brad, miez de nucă și boabe de struguri.',
      drink: 'Vin roșu sec Fetească Neagră, baricat, servit la temperatura camerei.',
      tip: 'Se feliază cel mai bine când este rece, direct din frigider, dar lăsați feliile 5 minute pe platou înainte de servire pentru a-și deschide buchetul de fum.'
    },
    {
      id: 'delicate',
      label: 'Slab & Fin (Copii)',
      description: 'Căutați ceva extrem de slab, curat, fin la gust și cu un conținut de sare redus, ideal pentru sandvișul de școală al copiilor sau diete ușoare.',
      productName: 'Mușchi File Carpatis',
      productId: 'muschi-file',
      productDesc: 'Mușchiuleț de porc extrem de slab și fin, fasonat manual cu atenție microscopică și zvântat domol la aer rece.',
      productImg: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
      sideDish: 'Felii subțiri de caș dulce proaspăt, măsline negre și roșii zemoase de grădină.',
      drink: 'Un pahar de must proaspăt stors de struguri sau apă plată aromatizată cu mentă.',
      tip: 'Datorită lipsei grăsimilor, se consumă exclusiv ca atare, în stare rece. Este extrem de digerabil și hrănitor.'
    },
    {
      id: 'creamy',
      label: 'Cremos & Tartinabil',
      description: 'Am poftă de ceva tartinabil, extrem de cremos, mătăsos și fin, preparat din ingrediente curate fără potențiatori de gust industriali.',
      productName: 'Paté Fin de Ficat din Bucovina',
      productId: 'pate-casa',
      productDesc: 'Un pateu mătăsos copt la abur, combinat cu unt proaspăt, ceapă înăbușită dulce și ierburi aromate sălbatice.',
      productImg: '/pate.jpg',
      sideDish: 'Pâine neagră caldă cu cartofi coaptă pe vatră și castraveți murați în saramură.',
      drink: 'Vin rosé proaspăt, fructat și rece, din podgoriile Iașului.',
      tip: 'Întundeți un strat generos pe pâine prăjită și adăugați feliuțe subțiri de gogoșari murați pentru un contrast crocant-cremos irezistibil.'
    }
  ];

  const activeCraving = CRAVINGS.find(c => c.id === selectedCravingId) || CRAVINGS[0];

  const triggerSmokeInfusion = () => {
    setIsInfusing(true);
    // Generate randomized smoke puffs
    const newPuffs = Array.from({ length: 15 }).map((_, i) => ({
      id: Date.now() + i,
      x: 10 + Math.random() * 80, // % from left
      size: 60 + Math.random() * 100, // px
    }));
    setSmokePuffs(newPuffs);

    setTimeout(() => {
      setIsInfusing(false);
    }, 2500);
  };

  // Testimonials slide carousel direction & active state
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [carouselDirection, setCarouselDirection] = useState<'left' | 'right'>('right');

  const nextTestimonial = () => {
    setCarouselDirection('right');
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCarouselDirection('left');
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Auto-slide testimonials
  useEffect(() => {
    const slideInterval = setInterval(nextTestimonial, 8000);
    return () => clearInterval(slideInterval);
  }, []);

  const handleProductClick = (productId: string) => {
    if (setSelectedProduct) {
      setSelectedProduct(productId);
    }
    setView('products');
  };

  const featuredProducts = PRODUCTS.filter(p => p.isSignature);

  return (
    <div className="overflow-x-hidden bg-bg-cream text-brand-wood selection:bg-brand-red selection:text-white">
      
      {/* 1. Hero Section with Interactive Parallax & Real-Time Embers */}
      <section 
        id="hero" 
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHoveringHero(true)}
        onMouseLeave={() => {
          setIsHoveringHero(false);
          setMousePos({ x: 0, y: 0 });
        }}
        className="relative min-h-screen flex items-center justify-center bg-brand-wood text-bg-cream pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 overflow-hidden cursor-default"
      >
        {/* Layer 1: Ambient Background radial gradient */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(185,28,28,0.2),transparent_75%)]" />
        
        {/* Layer 2: Parallax background loop video */}
        <motion.div 
          className="absolute inset-0 opacity-60 z-0 mix-blend-luminosity"
          animate={{
            x: isHoveringHero ? mousePos.x * 0.4 : 0,
            y: isHoveringHero ? mousePos.y * 0.4 : 0,
            scale: isHoveringHero ? 1.03 : 1
          }}
          transition={{ type: 'tween', ease: 'easeOut', duration: 0.5 }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover pointer-events-none"
          >
            <source src="/Carpatis.mp4" type="video/mp4" />
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1600" 
              alt="Bucovina Forest Wood" 
              className="w-full h-full object-cover"
            />
          </video>
        </motion.div>

        {/* Layer 3: Warm dark gradient overlay */}
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-brand-wood via-brand-wood/70 to-brand-wood/35" />

        {/* Layer 4: Floating Glowing Embers rising upwards */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
          {staticHeroEmbers.map((ember) => {
            return (
              <motion.div
                key={ember.id}
                initial={{ y: '110vh', x: `${ember.left}%`, opacity: 0, scale: 0.8 }}
                animate={{
                  y: '-10vh',
                  x: [`${ember.x1}%`, `${ember.x2}%`, `${ember.x3}%`],
                  opacity: [0, 0.9, 0.9, 0],
                  scale: [0.8, 1.2, 0.8, 0.5],
                }}
                transition={{
                  duration: ember.duration,
                  repeat: Infinity,
                  delay: ember.delay,
                  ease: 'easeOut',
                }}
                className="absolute rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-red-600 shadow-[0_0_12px_#f97316] blur-[0.5px]"
                style={{
                  width: `${ember.size}px`,
                  height: `${ember.size}px`,
                }}
              />
            );
          })}
        </div>

        {/* Hero Content Container */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center pt-8 pb-16 sm:pt-12 sm:pb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', delay: 0.1 }}
            className="inline-flex items-center space-x-2 bg-brand-red/20 border border-brand-red/30 px-4 py-1.5 rounded-full mb-6"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red animate-ping" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-brand-red-light font-display">AFUMARE NATURALĂ PE LEMN</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 100, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl md:text-8xl font-black tracking-tight leading-[1.12] text-white"
          >
            Gustul mezelurilor <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red-light via-orange-400 to-amber-500 font-serif italic font-normal">
              de odinioară
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 100, delay: 0.35 }}
            className="mt-6 text-base sm:text-xl text-bg-cream/80 font-sans max-w-2xl mx-auto leading-relaxed"
          >
            Fără compromisuri industriale. Carne aleasă, condimente simple cinstite și afumare artizanală lentă în turnuri tradiționale, în Suceava.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 100, delay: 0.5 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, shadow: '0 10px 25px rgba(239, 68, 68, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setView('products')}
              className="w-full sm:w-auto bg-brand-red hover:bg-brand-red-light text-white text-xs uppercase font-extrabold tracking-widest px-8 py-4 rounded-full transition-all shadow-lg cursor-pointer"
            >
              Explorează Produsele
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, bg: 'rgba(255,255,255,0.15)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setView('about')}
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white text-xs uppercase font-extrabold tracking-widest px-8 py-4 rounded-full border border-white/25 transition-all cursor-pointer"
            >
              Povestea Noastră
            </motion.button>
          </motion.div>
        </div>


      </section>

      {/* 2. Stats Section with Glassmorphic Bento Cards */}
      <section className="bg-bg-clay py-12 border-b border-brand-wood/5 relative z-10 -mt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-center">
            
            <ScrollReveal direction="blur-fade" duration={0.8} delay={100} className="h-full">
              <motion.div 
                whileHover={{ scale: 1.03, y: -4 }}
                className="p-8 bg-white/40 backdrop-blur-md rounded-2xl border border-white/50 shadow-sm hover:bg-white/70 transition-all duration-300 flex flex-col justify-center h-full"
              >
                <span className="block text-4xl sm:text-5xl font-serif font-black text-brand-red tracking-tight leading-none">
                  {counts.years === 0 ? '1991' : `Din 1991`}
                </span>
                <span className="block text-xs uppercase tracking-widest font-sans font-bold text-brand-wood/60 mt-3">
                  Peste trei decenii de mândrie locală
                </span>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal direction="blur-fade" duration={0.8} delay={200} className="h-full">
              <motion.div 
                whileHover={{ scale: 1.03, y: -4 }}
                className="p-8 bg-white/40 backdrop-blur-md rounded-2xl border border-white/50 shadow-sm hover:bg-white/70 transition-all duration-300 flex flex-col justify-center h-full"
              >
                <span className="block text-4xl sm:text-5xl font-serif font-black text-brand-red tracking-tight leading-none">
                  {counts.products === 0 ? '44+' : `${counts.products}+`}
                </span>
                <span className="block text-xs uppercase tracking-widest font-sans font-bold text-brand-wood/60 mt-3">
                  Produse create după rețete curate
                </span>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal direction="blur-fade" duration={0.8} delay={300} className="h-full">
              <motion.div 
                whileHover={{ scale: 1.03, y: -4 }}
                className="p-8 bg-white/40 backdrop-blur-md rounded-2xl border border-white/50 shadow-sm hover:bg-white/70 transition-all duration-300 flex flex-col justify-center h-full"
              >
                <span className="block text-4xl sm:text-5xl font-serif font-black text-brand-red tracking-tight leading-none">
                  {counts.counties === 0 ? '5' : `${counts.counties} județe`}
                </span>
                <span className="block text-xs uppercase tracking-widest font-sans font-bold text-brand-wood/60 mt-3">
                  Suceava, Botoșani, Iași, Neamț, Bacău
                </span>
              </motion.div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* 3. Povestea Carpatis Section with Editorial Image Layout */}
      <section className="py-24 bg-bg-cream relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Story Text (Left side) */}
            <ScrollReveal direction="left" duration={0.8} className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red font-display">FONDATORI ȘI MAIȘTRI MEZELARI</span>
                <h2 className="font-serif text-3xl sm:text-5xl font-black tracking-tight text-brand-wood mt-2 leading-tight">
                  O afacere de familie clădită pe <span className="italic font-normal text-brand-red font-serif">adevăr</span> și respect.
                </h2>
              </div>
              
              <div className="space-y-4 text-brand-wood/80 font-sans leading-relaxed text-sm sm:text-base">
                <p>
                  În anul 1991, când mărci industriale uriașe începeau să cucerească piața mezelurilor din România prin procese ultra-rapide și conservanți sintetici, o mică familie din Suceava s-a încăpățânat să creadă în altceva. Am deschis un mic atelier de mezelărie pe Strada Mirăuți, hotărâți să facem lucrurile cinstit, exact așa cu se pregăteau odinioară mezelurile bune în Bucovina.
                </p>
                <p>
                  La Carpatis, nu grăbim timpii. Credem că sarea, usturoiul proaspăt zdrobit, nucșoara, piperul și timpul de uscare sunt singurele secrete pentru a obține o textură fermă și un gust deosebit. Maistrul nostru mezelar este păstrătorul acestor măsuri și verifică personal fiecare lot înainte ca acesta să intre în turnurile noastre tradiționale de afumare.
                </p>
                <div className="border-l-4 border-brand-red pl-4 py-1 my-6 italic text-brand-wood/90 font-serif font-medium text-base sm:text-lg">
                  "Nu vindem mezeluri injectate cu apă pentru volum. Fiecare baton de salam de casă este zvântat și lăsat să scadă atât cât cere rețeta, dezvoltându-și gustul intens în mod natural."
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-6 text-brand-forest">
                <div className="flex items-center space-x-2 bg-white/40 border border-brand-wood/5 rounded-full px-4 py-2 shadow-sm">
                  <Award className="text-brand-red" size={16} />
                  <span className="text-[11px] uppercase tracking-wider font-bold">100% Carne Controlată</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/40 border border-brand-wood/5 rounded-full px-4 py-2 shadow-sm">
                  <Flame className="text-brand-red" size={16} />
                  <span className="text-[11px] uppercase tracking-wider font-bold">Fum Natural Din Fag</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/40 border border-brand-wood/5 rounded-full px-4 py-2 shadow-sm">
                  <Calendar className="text-brand-red" size={16} />
                  <span className="text-[11px] uppercase tracking-wider font-bold">Rețete neschimbate</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Editorial Image (Right side) */}
            <ScrollReveal direction="right" duration={0.8} delay={200} className="lg:col-span-5">
              <div className="relative group">
                <div className="absolute inset-0 bg-brand-red rounded-2xl transform translate-x-3 translate-y-3 -z-10 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-500" />
                <div className="overflow-hidden border border-brand-wood/10 rounded-2xl shadow-2xl">
                  <img
                    src="/src/assets/images/bucovina_smoked_meats_1783756764333.jpg"
                    alt="Pregătirea mezelurilor tradiționale Bucovina"
                    className="w-full h-[450px] object-cover filter contrast-[1.05] grayscale-[10%] group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle caption */}
                  <div className="absolute bottom-4 left-4 right-4 bg-brand-wood/90 backdrop-blur-sm p-4 text-bg-cream rounded-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-xs uppercase tracking-widest font-bold">Moștenire vie</p>
                    <p className="text-[11px] text-white/70 mt-1 font-sans">Turnurile noastre tradiționale de afumare folosesc exclusiv jar de fag.</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* 4. Procesul Nostru (Dark Dramatic Grid Layout) */}
      <section className="bg-brand-wood text-bg-cream py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom,rgba(185,28,28,0.12),transparent_70%)]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red-light font-display">PROCESUL ARTIZANAL</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-black tracking-tight text-white mt-2">
              Cum se naște <span className="italic font-normal text-brand-red-light font-serif">gustul</span> Bucovinei?
            </h2>
            <p className="text-white/60 font-sans mt-4 text-sm sm:text-base leading-relaxed">
              Fiecare produs care ajunge pe masa dumneavoastră trece prin 4 pași fundamentali, supravegheați zilnic de maeștriii noștri în mezelărie.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            
            {/* Step 1 */}
            <ScrollReveal direction="reveal-3d" delay={100} duration={0.8} className="h-full">
              <motion.div 
                whileHover={{ y: -8, backgroundColor: 'rgba(255,255,255,0.08)' }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl transition-all duration-300 h-full flex flex-col group"
              >
                <span className="font-serif text-5xl font-black text-brand-red-light group-hover:text-amber-500 transition-colors">01</span>
                <h3 className="font-serif text-xl font-bold text-white mt-4">Selecția Cărnii</h3>
                <p className="text-sm text-white/70 font-sans mt-3 leading-relaxed flex-grow">
                  Folosim doar piese întregi de carne proaspătă de calitate controlată. Curățăm manual fiecare secțiune, îndepărtând tendoanele și grăsimea în exces.
                </p>
                <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-white/40 group-hover:text-white/80 transition-colors flex items-center space-x-1">
                  <ShieldCheck size={14} className="text-brand-red-light animate-pulse" />
                  <span>Fără compromisuri</span>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Step 2 */}
            <ScrollReveal direction="reveal-3d" delay={200} duration={0.8} className="h-full">
              <motion.div 
                whileHover={{ y: -8, backgroundColor: 'rgba(255,255,255,0.08)' }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl transition-all duration-300 h-full flex flex-col group"
              >
                <span className="font-serif text-5xl font-black text-brand-red-light group-hover:text-amber-500 transition-colors">02</span>
                <h3 className="font-serif text-xl font-bold text-white mt-4">Marinare Lungă</h3>
                <p className="text-sm text-white/70 font-sans mt-3 leading-relaxed flex-grow">
                  Lăsăm carnea la fezandat în baiț natural de usturoi, piper, sare și mirodenii montane între 48 și 72 de ore, la temperaturi reci constante.
                </p>
                <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-white/40 group-hover:text-white/80 transition-colors flex items-center space-x-1">
                  <Heart size={14} className="text-brand-red-light animate-pulse" />
                  <span>Timp de odihnă</span>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Step 3 */}
            <ScrollReveal direction="reveal-3d" delay={300} duration={0.8} className="h-full">
              <motion.div 
                whileHover={{ y: -8, backgroundColor: 'rgba(255,255,255,0.08)' }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl transition-all duration-300 h-full flex flex-col group"
              >
                <span className="font-serif text-5xl font-black text-brand-red-light group-hover:text-amber-500 transition-colors">03</span>
                <h3 className="font-serif text-xl font-bold text-white mt-4">Legare Manuală</h3>
                <p className="text-sm text-white/70 font-sans mt-3 leading-relaxed flex-grow">
                  Nu folosim clipsuri automate de plastic pe mezelurile noastre de nișă. Maeștrii leagă sfoara de cânepă manual, creând acea formă robustă de odinioară.
                </p>
                <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-white/40 group-hover:text-white/80 transition-colors flex items-center space-x-1">
                  <Award size={14} className="text-brand-red-light animate-pulse" />
                  <span>Mână de maistru</span>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Step 4 */}
            <ScrollReveal direction="reveal-3d" delay={400} duration={0.8} className="h-full">
              <motion.div 
                whileHover={{ y: -8, backgroundColor: 'rgba(255,255,255,0.08)' }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl transition-all duration-300 h-full flex flex-col group"
              >
                <span className="font-serif text-5xl font-black text-brand-red-light group-hover:text-amber-500 transition-colors">04</span>
                <h3 className="font-serif text-xl font-bold text-white mt-4">Afumare pe Lemn</h3>
                <p className="text-sm text-white/70 font-sans mt-3 leading-relaxed flex-grow">
                  Maturăm mezelurile în fum natural dens din lemn uscat de fag și de cireș. Fără substanțe chimice injectate sau fum artificial lichid.
                </p>
                <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-white/40 group-hover:text-white/80 transition-colors flex items-center space-x-1">
                  <Flame size={14} className="text-amber-400 animate-pulse" />
                  <span>Jar natural de fag</span>
                </div>
              </motion.div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* NEW: 5. Bucovina Wood & Smoke Sensory Explorer (THE ABSOLUTE WOW ELEMENT) */}
      <section className="py-24 bg-bg-clay relative overflow-hidden">
        {/* Decorative ambient smoke effect based on selected wood type */}
        <motion.div 
          className="absolute inset-0 z-0 pointer-events-none transition-colors duration-1000"
          style={{ backgroundColor: selectedWood.smokeColor }}
        />
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-red-500/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red block font-display">SENSORY PLAYGROUND</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-black tracking-tight text-brand-wood mt-2">
              Exploratorul Senzorial de <span className="italic font-normal text-brand-red font-serif">Lemn & Fum</span>
            </h2>
            <p className="text-brand-wood/70 font-sans mt-4 text-sm sm:text-base leading-relaxed">
              Tradiția are gusturi distincte în funcție de lemnul ars în turnuri. Selectați tipul de lemn folosit de meșterii Carpatis pentru a-i explora notele secrete, intensitatea aromatică și asocierile culinare perfecte.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: Wood Selection Grid (Col Span 5) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-brand-wood/50 block pl-1">Alegeți esența lemnoasă:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  {WOOD_TYPES.map((wood) => {
                    const isSelected = selectedWood.id === wood.id;
                    return (
                      <button
                        key={wood.id}
                        onClick={() => setSelectedWood(wood)}
                        className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all relative overflow-hidden flex items-center space-x-4 cursor-pointer ${
                          isSelected 
                            ? 'bg-white border-brand-red shadow-[0_15px_30px_-5px_rgba(33,19,13,0.08)]' 
                            : 'bg-white/40 border-brand-wood/10 hover:border-brand-wood/30 hover:bg-white/60'
                        }`}
                      >
                        {/* Selected Indicator Line */}
                        {isSelected && (
                          <motion.div 
                            layoutId="selectedWoodBorder"
                            className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red"
                          />
                        )}
                        
                        {/* Glow Dot */}
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${wood.color}15` }}
                        >
                          <Flame style={{ color: wood.color }} size={18} className={isSelected ? 'animate-bounce' : ''} />
                        </div>

                        <div>
                          <h4 className="font-serif font-black text-sm text-brand-wood">{wood.name}</h4>
                          <span className="text-[10px] font-sans text-brand-wood/50">Tipul de dulceață: {wood.sweetness}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Informative Label */}
              <div className="bg-brand-wood text-bg-cream p-5 rounded-2xl border border-white/5 space-y-2 hidden lg:block">
                <div className="flex items-center space-x-2">
                  <Award size={16} className="text-amber-400" />
                  <span className="text-xs uppercase font-extrabold tracking-widest">Garanția Autenticității</span>
                </div>
                <p className="text-[11px] text-white/70 leading-relaxed">
                  Toate lemnele noastre sunt uscate natural timp de cel puțin 18 luni înainte de utilizare pentru a asigura eliminarea completă a limfei acide.
                </p>
              </div>
            </div>

            {/* Right: Interactive Terminal Display (Col Span 7) */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedWood.id}
                  initial={{ opacity: 0, x: 20, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 150 }}
                  className="bg-white border border-brand-wood/10 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-brand-wood/5 h-full flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Smoke Puffs overlay drifting in background */}
                  <AnimatePresence>
                    {isInfusing && (
                      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 rounded-3xl">
                        {smokePuffs.map((puff, index) => (
                          <motion.div
                            key={puff.id}
                            initial={{ y: '100%', x: `${puff.x}%`, scale: 0.3, opacity: 0 }}
                            animate={{
                              y: '-30%',
                              scale: [0.3, 1.3, 2.0],
                              opacity: [0, 0.28, 0.12, 0],
                              rotate: [0, index % 2 === 0 ? 45 : -45]
                            }}
                            transition={{
                              duration: 1.8 + Math.random() * 0.8,
                              ease: 'easeOut',
                              delay: index * 0.05
                            }}
                            className="absolute rounded-full filter blur-2xl"
                            style={{
                              width: `${puff.size}px`,
                              height: `${puff.size}px`,
                              background: `radial-gradient(circle, ${selectedWood.color}33 0%, transparent 70%)`,
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </AnimatePresence>

                  {/* Title & Description */}
                  <div className="space-y-6 relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-wood/5 pb-5">
                      <div>
                        <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-brand-forest">Esență Selecționată Bucovina</span>
                        <h3 className="font-serif text-2xl sm:text-3xl font-black text-brand-wood mt-1">{selectedWood.name}</h3>
                      </div>
                      <div className="flex items-center space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={triggerSmokeInfusion}
                          disabled={isInfusing}
                          className="inline-flex items-center space-x-1.5 bg-brand-red text-white text-[10px] font-sans font-bold uppercase tracking-wider px-3.5 py-2 rounded-full cursor-pointer shadow-md hover:bg-brand-red-light transition-all disabled:opacity-50"
                        >
                          <Flame size={12} className={isInfusing ? "animate-spin" : "animate-pulse"} />
                          <span>{isInfusing ? "Se afumă..." : "Infusează Fum"}</span>
                        </motion.button>
                        <div className="inline-flex items-center space-x-1.5 bg-brand-forest/10 px-3 py-2 rounded-full text-brand-forest hidden sm:inline-flex">
                          <Sparkles size={12} />
                          <span className="text-[10px] font-sans font-bold uppercase tracking-wider">{selectedWood.sweetness}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-brand-wood/80 font-sans text-sm sm:text-base leading-relaxed">
                      {selectedWood.description}
                    </p>

                    {/* Interactive Dials / Sliders (Non-adjustable, showing spec metrics) */}
                    <div className="space-y-4 pt-2">
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs text-brand-wood/70 font-semibold font-sans">
                          <span className="flex items-center space-x-1">
                            <Sliders size={13} className="text-brand-red" />
                            <span>Intensitate Fum Natural</span>
                          </span>
                          <span className="font-mono text-brand-wood">{selectedWood.intensity}%</span>
                        </div>
                        <div className="h-2 bg-brand-wood/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${selectedWood.intensity}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="h-full rounded-full bg-gradient-to-r from-orange-500 to-brand-red"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs text-brand-wood/70 font-semibold font-sans">
                          <span className="flex items-center space-x-1">
                            <Sliders size={13} className="text-brand-red" />
                            <span>Densitate Turn de Afumare</span>
                          </span>
                          <span className="font-mono text-brand-wood">{selectedWood.density}%</span>
                        </div>
                        <div className="h-2 bg-brand-wood/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${selectedWood.density}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                            className="h-full rounded-full bg-gradient-to-r from-orange-500 to-brand-red"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Culinary Pairing and Recommended Products */}
                  <div className="mt-8 pt-6 border-t border-brand-wood/5 space-y-5 relative z-10">
                    {/* Pairing info */}
                    <div className="flex items-start space-x-3.5 bg-bg-clay/50 p-4 rounded-xl border border-brand-wood/5">
                      <UtensilsCrossed size={18} className="text-brand-red shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs uppercase font-extrabold tracking-wider text-brand-wood">Asociere Gastronomică Ideală:</h4>
                        <p className="text-xs text-brand-wood/80 font-sans mt-1 leading-relaxed">{selectedWood.pairing}</p>
                      </div>
                    </div>

                    {/* Products recommendation list */}
                    <div className="space-y-2.5">
                      <h4 className="text-xs uppercase font-extrabold tracking-wider text-brand-wood flex items-center space-x-1">
                        <Award size={14} className="text-brand-forest" />
                        <span>Mezeluri Semnătură Afumate cu acest Lemn:</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedWood.products.map((pName, index) => (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            key={index}
                            onClick={() => {
                              // Find corresponding product if possible, else just redirect
                              const matchedProduct = PRODUCTS.find(pr => pr.name.toLowerCase().includes(pName.split(' ')[0].toLowerCase()));
                              if (matchedProduct) {
                                handleProductClick(matchedProduct.id);
                              } else {
                                setView('products');
                              }
                            }}
                            className="text-[11px] bg-brand-wood text-bg-cream px-3 py-1.5 rounded-full font-bold uppercase tracking-wider hover:bg-brand-red transition-all cursor-pointer shadow-sm flex items-center space-x-1"
                          >
                            <span>{pName}</span>
                            <Eye size={10} className="text-white/60" />
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* NEW SECTION: Taste Matchmaker (THE ABSOLUTE WOW ELEMENT) */}
      <section className="py-24 bg-white border-t border-b border-brand-wood/5 relative overflow-hidden">
        {/* Subtle background graphics */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-brand-red/5 blur-3xl pointer-events-none" />
        <div className="absolute left-10 bottom-10 w-64 h-64 rounded-full bg-brand-forest/5 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red block font-display">ASOCIATOR DE POFTE</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-black tracking-tight text-brand-wood mt-2">
              Găsește mezelul perfect <span className="italic font-normal text-brand-red font-serif">după gustul tău</span>
            </h2>
            <p className="text-brand-wood/70 font-sans mt-4 text-sm leading-relaxed">
              Fiecare zi aduce o poftă diferită. Alege profilul tău de gust de astăzi și lasă-ne să îți recomandăm asocierea gastronomică ideală, inspirată de tradițiile bucovinene.
            </p>
          </div>

          {/* Interactive Craving Selectors */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 max-w-4xl mx-auto">
            {CRAVINGS.map((craving) => {
              const isSelected = selectedCravingId === craving.id;
              return (
                <button
                  key={craving.id}
                  onClick={() => setSelectedCravingId(craving.id)}
                  className={`relative text-xs uppercase font-extrabold tracking-widest px-6 py-3 rounded-full transition-all cursor-pointer border ${
                    isSelected 
                      ? 'text-white border-brand-red shadow-lg' 
                      : 'text-brand-wood border-brand-wood/10 hover:border-brand-wood/30 bg-bg-clay/50 hover:bg-white'
                  }`}
                >
                  <span className="relative z-10">{craving.label}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="activeCravingPill"
                      className="absolute inset-0 bg-brand-red rounded-full -z-0"
                      transition={{ type: 'spring', stiffness: 150, damping: 18 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Recommender Result Showcase Container */}
          <div className="max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCravingId}
                initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
                transition={{ type: 'spring', damping: 25, stiffness: 140 }}
                className="bg-bg-clay/60 border border-brand-wood/10 rounded-3xl p-6 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                
                {/* Product Match Card (Col 5) */}
                <div className="lg:col-span-5">
                  <div className="bg-white border border-brand-wood/10 rounded-2xl overflow-hidden shadow-md group">
                    <div className="relative aspect-[4/3] overflow-hidden bg-bg-cream">
                      <img
                        src={activeCraving.productImg}
                        alt={activeCraving.productName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-4 left-4 bg-brand-forest text-bg-cream text-[9px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-lg shadow-sm">
                        Recomandarea Maistrului
                      </span>
                    </div>

                    <div className="p-6 space-y-4">
                      <div>
                        <span className="text-[9px] uppercase font-extrabold tracking-widest text-brand-red">Selecție Premium</span>
                        <h3 className="font-serif text-xl font-black text-brand-wood mt-0.5">{activeCraving.productName}</h3>
                      </div>
                      <p className="text-xs text-brand-wood/80 font-sans leading-relaxed">
                        {activeCraving.productDesc}
                      </p>
                      
                      <button
                        onClick={() => handleProductClick(activeCraving.productId)}
                        className="w-full text-center bg-brand-red hover:bg-brand-red-light text-white text-[10px] uppercase font-bold tracking-widest py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                      >
                        <Eye size={12} />
                        <span>Vezi Detalii Produs</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Gastronomic Pairing Guide (Col 7) */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="text-xs font-bold text-brand-red uppercase tracking-[0.2em] font-display">DECE ESTE PERFECT?</span>
                    <h3 className="font-serif text-2xl font-black text-brand-wood mt-1">Ghidul de Servire Tradițional</h3>
                    <p className="text-xs sm:text-sm text-brand-wood/70 font-sans mt-2 leading-relaxed">
                      {activeCraving.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Wine Companion card */}
                    <div className="bg-white p-5 rounded-2xl border border-brand-wood/5 space-y-2 shadow-sm">
                      <div className="flex items-center space-x-2 text-brand-red">
                        <Wine size={16} />
                        <h4 className="text-xs uppercase font-extrabold tracking-wider font-sans">Licoare Însoțitoare</h4>
                      </div>
                      <p className="text-xs text-brand-wood/80 font-sans leading-relaxed">
                        {activeCraving.drink}
                      </p>
                    </div>

                    {/* Side Dish companion card */}
                    <div className="bg-white p-5 rounded-2xl border border-brand-wood/5 space-y-2 shadow-sm">
                      <div className="flex items-center space-x-2 text-brand-forest">
                        <ChefHat size={16} />
                        <h4 className="text-xs uppercase font-extrabold tracking-wider font-sans">Garnitură & Pâine</h4>
                      </div>
                      <p className="text-xs text-brand-wood/80 font-sans leading-relaxed">
                        {activeCraving.sideDish}
                      </p>
                    </div>

                  </div>

                  {/* Secret Cooking Tip block */}
                  <div className="bg-brand-wood text-bg-cream/95 p-5 rounded-2xl border border-white/5 space-y-1.5 shadow-md">
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block font-display">SFAT DE PREPARARE DE LA MAISTRU</span>
                    <p className="text-xs leading-relaxed font-sans text-white/80">
                      "{activeCraving.tip}"
                    </p>
                  </div>

                  <div className="flex items-center space-x-4 border-t border-brand-wood/5 pt-4">
                    <div className="text-[11px] font-serif italic text-brand-wood/50">
                      Garantat de familia Carpatis, în Suceava.
                    </div>
                  </div>

                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 6. Signature Products Preview (Premium Grid with dynamic hover overlays) */}
      <section className="py-24 bg-bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red font-display">MEȘTEȘUG DE NOBILE REȚETE</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-black tracking-tight text-brand-wood mt-2 leading-none">
                Specialitățile Noastre <span className="italic font-normal text-brand-red font-serif">Semnătură</span>
              </h2>
            </div>
            <button
              onClick={() => setView('products')}
              className="group flex items-center space-x-2 text-xs uppercase font-extrabold tracking-widest text-brand-red hover:text-brand-red-light transition-colors focus:outline-none cursor-pointer"
            >
              <span>Vezi toate produsele</span>
              <ChevronRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, idx) => (
              <motion.div 
                key={product.id} 
                className="group cursor-pointer"
                whileHover={{ y: -10 }}
                onClick={() => handleProductClick(product.id)}
              >
                <div className="bg-white border border-brand-wood/5 group-hover:border-brand-red/30 group-hover:ring-1 group-hover:ring-brand-red/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
                  {/* Image Container with Tag */}
                  <div className="relative overflow-hidden aspect-[4/3] bg-bg-clay border-b border-brand-wood/5">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-brand-red text-bg-cream text-[9px] uppercase font-bold tracking-[0.18em] px-3 py-1.5 rounded-lg shadow-md font-sans">
                      Rețetă Originală
                    </div>
                  </div>

                  {/* Body Details */}
                  <div className="p-7 flex-grow flex flex-col">
                    <span className="text-[10px] uppercase font-extrabold tracking-widest text-brand-forest">
                      {product.category}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-brand-wood mt-1.5 group-hover:text-brand-red transition-colors leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-brand-wood/70 font-sans mt-3 leading-relaxed flex-grow">
                      {product.description.substring(0, 115)}...
                    </p>

                    {/* Quick Nutrition Tag bar */}
                    <div className="mt-6 pt-5 border-t border-brand-wood/10 flex justify-between items-center text-[10px] font-mono text-brand-wood/50">
                      <span>Proteine: <strong className="text-brand-wood font-sans font-bold">{product.nutrition.protein}g</strong></span>
                      <span>Lipide: <strong className="text-brand-wood font-sans font-bold">{product.nutrition.fat}g</strong></span>
                      <span>Calorii: <strong className="text-brand-wood font-sans font-bold">{product.nutrition.calories} kcal</strong></span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Puncte de Vanzare - Unde Ne Găsești (Visual Location Grid) */}
      <section className="bg-bg-clay py-24 border-t border-b border-brand-wood/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Visual cards side */}
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
              
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white border border-brand-wood/5 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-start space-x-3">
                  <MapPin className="text-brand-red mt-1 shrink-0" size={20} />
                  <div>
                    <h3 className="font-serif text-lg font-bold text-brand-wood">Suceava (Sediul Central)</h3>
                    <p className="text-xs font-sans text-brand-wood/70 mt-1">Strada Mirăuți nr. 72 (Magazin de Fabrică)</p>
                    <p className="text-[11px] font-mono text-brand-forest mt-1.5 font-semibold">Program: L–V: 07:00–16:00, S: 08:00–13:00</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white border border-brand-wood/5 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-start space-x-3">
                  <MapPin className="text-brand-red mt-1 shrink-0" size={20} />
                  <div>
                    <h3 className="font-serif text-lg font-bold text-brand-wood">Iași (Alexandru cel Bun)</h3>
                    <p className="text-xs font-sans text-brand-wood/70 mt-1">Bulevardul Alexandru cel Bun nr. 12, Bl. H4</p>
                    <p className="text-[11px] font-mono text-brand-forest mt-1.5 font-semibold">Program: L–V: 08:00–19:00, S: 08:00–15:00</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white border border-brand-wood/5 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-start space-x-3">
                  <MapPin className="text-brand-red mt-1 shrink-0" size={20} />
                  <div>
                    <h3 className="font-serif text-lg font-bold text-brand-wood">Alte 3 județe deservite</h3>
                    <p className="text-xs font-sans text-brand-wood/70 mt-1">Puncte de vânzare active în Botoșani, Piatra Neamț și Bacău.</p>
                    <button 
                      onClick={() => setView('stores')}
                      className="text-[11px] font-sans text-brand-red uppercase font-extrabold tracking-wider mt-2.5 hover:text-brand-red-light focus:outline-none cursor-pointer inline-flex items-center space-x-1"
                    >
                      <span>Vezi toate punctele de vânzare</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Content side */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red font-display">PREZENȚĂ REȚEA REGIONALĂ</span>
                <h2 className="font-serif text-3xl sm:text-5xl font-black tracking-tight text-brand-wood mt-2 leading-tight">
                  Suntem prezenți în <span className="italic font-normal text-brand-red font-serif">5 județe</span> mari din Moldova.
                </h2>
              </div>
              <p className="text-brand-wood/80 font-sans text-sm sm:text-base leading-relaxed">
                Am creat o rețea strânsă de distribuție și magazine proprii pentru ca dumneavoastră să aveți acces mereu la preparate de o prospețime deplină. Fiecare punct de vânzare este aprovizionat direct de la fabrica noastră din Suceava de 3 ori pe săptămână.
              </p>
              <p className="text-brand-wood/80 font-sans text-sm sm:text-base leading-relaxed">
                Căutați sigla autentică Carpatis Bucovina în vitrinele noastre frigorifice și cereți produsele noastre originale meșterilor de la tejghea!
              </p>
              <div className="pt-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setView('stores')}
                  className="bg-brand-forest hover:bg-brand-forest-light text-bg-cream text-xs uppercase font-extrabold tracking-widest px-8 py-4 rounded-full transition-all cursor-pointer shadow-md inline-flex items-center space-x-2"
                >
                  <span>Găsește Magazinul Cel Mai Apropiat</span>
                </motion.button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. Testimonials Section (Fluid Carousel with AnimatePresence) */}
      <section className="py-24 bg-bg-cream overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red block mb-2 font-display">OPINII ȘI RECENZII</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-black tracking-tight text-brand-wood animate-fade-in-up">
            Gândurile celor care ne aleg <span className="italic font-normal text-brand-red font-serif">zilnic</span>
          </h2>

          <div className="relative mt-16 min-h-[260px] md:min-h-[220px]">
            <Quote className="text-brand-red/5 absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-6" size={100} />

            <AnimatePresence mode="wait" initial={false} custom={carouselDirection}>
              <motion.div
                key={activeTestimonial}
                custom={carouselDirection}
                initial={{ opacity: 0, x: carouselDirection === 'right' ? 50 : -50, filter: 'blur(4px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: carouselDirection === 'right' ? -50 : 50, filter: 'blur(4px)' }}
                transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                className="relative z-10 space-y-6 px-4 md:px-12 flex flex-col justify-center items-center"
              >
                {/* Stars */}
                <div className="flex justify-center items-center space-x-1 text-amber-500">
                  {Array.from({ length: TESTIMONIALS[activeTestimonial].rating }).map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" stroke="none" />
                  ))}
                </div>

                <p className="text-base sm:text-xl font-serif text-brand-wood/90 leading-relaxed italic max-w-2xl">
                  "{TESTIMONIALS[activeTestimonial].text}"
                </p>

                <div>
                  <h4 className="font-sans font-extrabold text-xs uppercase tracking-wider text-brand-wood">
                    {TESTIMONIALS[activeTestimonial].name}
                  </h4>
                  <p className="text-[11px] text-brand-wood/50 font-sans mt-1">
                    {TESTIMONIALS[activeTestimonial].role} · {TESTIMONIALS[activeTestimonial].location}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Controls */}
          <div className="flex justify-center items-center space-x-5 mt-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="border border-brand-wood/10 hover:border-brand-red bg-white text-brand-wood hover:text-brand-red p-3 rounded-full transition-all cursor-pointer focus:outline-none shadow-sm"
              aria-label="Recenzia precedentă"
            >
              <ChevronLeft size={16} />
            </motion.button>
            
            <div className="flex space-x-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCarouselDirection(idx > activeTestimonial ? 'right' : 'left');
                    setActiveTestimonial(idx);
                  }}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeTestimonial ? 'bg-brand-red w-5' : 'bg-brand-wood/20 hover:bg-brand-wood/40'
                  }`}
                  aria-label={`Sari la recenzia ${idx + 1}`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="border border-brand-wood/10 hover:border-brand-red bg-white text-brand-wood hover:text-brand-red p-3 rounded-full transition-all cursor-pointer focus:outline-none shadow-sm"
              aria-label="Recenzia următoare"
            >
              <ChevronRight size={16} />
            </motion.button>
          </div>

        </div>
      </section>

      {/* 9. Final CTA Editorial Banner */}
      <section className="bg-brand-forest text-bg-cream py-24 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/5 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-brand-red/10 blur-[80px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red-light block font-display">SERVIRE TRADIȚIONALĂ</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Adu pe masa ta <span className="italic font-normal text-brand-red-light font-serif">gustul cinstit</span> <br />al Bucovinei de altădată
            </h2>
            <p className="text-white/70 font-sans text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              Descoperă mezeluri din carne curată, condimentate manual, maturate natural și afumate la foc de lemne. Pentru mese de familie desăvârșite.
            </p>
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setView('products')}
                className="w-full sm:w-auto bg-brand-red hover:bg-brand-red-light text-white text-xs uppercase font-extrabold tracking-widest px-8 py-4 rounded-full transition-all cursor-pointer shadow-lg shadow-brand-red/20"
              >
                Vezi Produsele Noastre
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, bg: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setView('contact')}
                className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white text-xs uppercase font-extrabold tracking-widest px-8 py-4 rounded-full border border-white/20 transition-all cursor-pointer"
              >
                Intră în Legătură cu Noi
              </motion.button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
