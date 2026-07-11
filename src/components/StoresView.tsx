/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Store, 
  ChevronRight, 
  Navigation, 
  Map as MapIcon, 
  Sparkles,
  Search,
  LocateFixed,
  Route
} from 'lucide-react';
import { STORES } from '../data';

export default function StoresView() {
  const [selectedCounty, setSelectedCounty] = useState<string>('toate');
  const [selectedStore, setSelectedStore] = useState(STORES[0]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const counties = [
    { id: 'toate', label: 'Toate Județele' },
    { id: 'Suceava', label: 'Suceava' },
    { id: 'Iași', label: 'Iași' },
    { id: 'Botoșani', label: 'Botoșani' },
    { id: 'Neamț', label: 'Neamț' },
    { id: 'Bacău', label: 'Bacău' },
  ];

  // Filters logic combining search and county selection
  const filteredStores = STORES.filter((store) => {
    const matchesCounty = selectedCounty === 'toate' || store.county === selectedCounty;
    const matchesSearch = store.city.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          store.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCounty && matchesSearch;
  });

  // Generate safe dynamic map embed url
  const getMapUrl = (store: typeof STORES[0]) => {
    if (store.mapEmbedUrl) return store.mapEmbedUrl;
    return `https://maps.google.com/maps?q=${encodeURIComponent(
      store.address + ', ' + store.city + ', Romania'
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };

  return (
    <div className="bg-bg-cream min-h-screen pt-32 sm:pt-36 lg:pt-40 pb-16 selection:bg-brand-red selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red font-display">UNDE SUNTEM PREZENȚI</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-black tracking-tight text-brand-wood mt-2 leading-tight">
            Magazinele Noastre <span className="italic font-normal text-brand-red font-serif">Proprii</span>
          </h1>
          <p className="text-brand-wood/70 font-sans mt-3 text-sm sm:text-base leading-relaxed">
            Mezelurile Carpatis ajung de 3 ori pe săptămână proaspete și reci direct de la fabrica noastră din Suceava în vitrinele magazinelor de mai jos.
          </p>
        </div>

        {/* Toolbar Bar: Filters & Search query */}
        <div className="bg-white/40 backdrop-blur-md border border-brand-wood/10 rounded-2xl p-6 sm:p-8 mb-12 shadow-sm space-y-6 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input bar */}
            <div className="relative flex-grow max-w-md">
              <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-brand-wood/40" size={16} />
              <input
                type="text"
                placeholder="Caută oraș sau stradă..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-brand-wood/10 text-brand-wood placeholder-brand-wood/40 text-xs py-2.5 pl-10 pr-8 rounded-full focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all shadow-inner"
              />
            </div>

            <div className="text-[11px] font-mono text-brand-wood/60 flex items-center space-x-1">
              <LocateFixed size={12} className="text-brand-red animate-pulse" />
              <span>Găsite: <strong>{filteredStores.length}</strong> magazine active</span>
            </div>

          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-t border-brand-wood/5 pt-5">
            <span className="text-[10px] uppercase font-bold text-brand-wood/50 mr-2 flex items-center space-x-1 shrink-0">
              <MapIcon size={12} />
              <span>Filtru Județ:</span>
            </span>
            {counties.map((c) => {
              const isSelected = selectedCounty === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCounty(c.id)}
                  className={`relative text-[10px] uppercase font-extrabold tracking-widest px-4 py-2 rounded-full transition-all cursor-pointer ${
                    isSelected ? 'text-white' : 'text-brand-wood hover:text-brand-red bg-white/40 border border-brand-wood/5'
                  }`}
                >
                  <span className="relative z-10">{c.label}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="activeStoreCountyPill"
                      className="absolute inset-0 bg-brand-red rounded-full -z-0 shadow-md"
                      transition={{ type: 'spring', stiffness: 150, damping: 18 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Double Column layout: Stores list on left, Interactive map on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Interactive Stores Card List */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-2xl font-black text-brand-wood flex items-center space-x-2">
              <Store className="text-brand-red" size={24} />
              <span>Locații Active ({filteredStores.length})</span>
            </h2>

            <motion.div 
              ref={scrollContainerRef}
              layout 
              className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 scrollbar-thin"
            >
              <AnimatePresence mode="popLayout">
                {filteredStores.map((store) => {
                  const isSelected = selectedStore.id === store.id;
                  return (
                    <motion.div
                      layout
                      key={store.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 140, damping: 18 }}
                      onClick={() => setSelectedStore(store)}
                      className={`relative p-6 rounded-2xl border transition-all cursor-pointer select-none ${
                        isSelected 
                          ? 'bg-white border-brand-red shadow-lg ring-1 ring-brand-red/20' 
                          : 'bg-white/60 hover:bg-white border-brand-wood/10 shadow-sm hover:shadow-md'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <span className={`text-[9px] font-sans font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full ${
                            isSelected ? 'bg-brand-red text-white' : 'bg-brand-red/5 text-brand-red'
                          }`}>
                            Județul {store.county}
                          </span>
                          <h3 className="font-serif text-lg font-black text-brand-wood mt-3">
                            {store.city} — {store.id === 'magazin-fabrica-suceava' ? 'Magazin Fabrică' : 'Magazin Dedicat'}
                          </h3>
                        </div>

                        {isSelected && (
                          <motion.span 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="bg-brand-forest/10 text-brand-forest text-[10px] font-sans font-bold px-3 py-1.5 rounded-lg flex items-center space-x-1.5 shrink-0"
                          >
                            <Route size={12} className="text-brand-forest" />
                            <span>Selectat</span>
                          </motion.span>
                        )}
                      </div>

                      <div className="mt-5 space-y-3 text-xs text-brand-wood/80 font-sans border-t border-brand-wood/5 pt-4">
                        
                        <div className="flex items-start space-x-2.5">
                          <MapPin className="text-brand-red shrink-0 mt-0.5" size={14} />
                          <span className="leading-relaxed">{store.address}</span>
                        </div>

                        {store.phone && (
                          <div className="flex items-center space-x-2.5">
                            <Phone className="text-brand-red shrink-0" size={14} />
                            <span>{store.phone}</span>
                          </div>
                        )}

                        <div className="flex items-start space-x-2.5">
                          <Clock className="text-brand-red shrink-0 mt-0.5" size={14} />
                          <div>
                            <p className="font-semibold text-brand-wood">{store.hours}</p>
                            <p className="text-[10px] text-brand-wood/50 mt-0.5">Aprovizionare de 3 ori pe săptămână. Duminică închis.</p>
                          </div>
                        </div>

                      </div>

                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right: Interactive Maps panel & information */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            
            <div className="bg-white border border-brand-wood/10 rounded-2xl overflow-hidden shadow-xl">
              
              <div className="bg-brand-wood text-bg-cream p-5 sm:p-6 flex justify-between items-center border-b border-white/5">
                <div>
                  <h3 className="font-serif text-lg font-black text-white">Localizare {selectedStore.city}</h3>
                  <p className="text-xs text-white/60 font-sans mt-1">{selectedStore.address}</p>
                </div>
                <div className="bg-brand-red-light p-2.5 rounded-full text-brand-wood">
                  <MapPin size={20} className="text-white" />
                </div>
              </div>

              {/* Dynamic Interactive Iframe Embed with fade loading key trigger */}
              <div className="h-[380px] bg-bg-clay relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.iframe
                    key={selectedStore.id}
                    initial={{ opacity: 0, filter: 'grayscale(100%)' }}
                    animate={{ opacity: 1, filter: 'grayscale(0%)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    src={getMapUrl(selectedStore)}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Harta ${selectedStore.city}`}
                  />
                </AnimatePresence>
              </div>

              <div className="p-5 bg-bg-clay/30 text-xs font-sans text-brand-wood/75 border-t border-brand-wood/5 leading-relaxed flex items-start space-x-2">
                <Sparkles size={14} className="text-brand-red shrink-0 mt-0.5" />
                <span>
                  <strong>Transport Frigorific Propriu:</strong> Toate produsele din magazinul din <strong>{selectedStore.city}</strong> sunt livrate cu flota proprie de autospeciale frigorifice Carpatis la o temperatură strictă de 2-4°C direct din Suceava.
                </span>
              </div>

            </div>

            {/* Special event orders call-to-action */}
            <div className="bg-brand-forest text-bg-cream/95 p-6 sm:p-8 rounded-2xl border border-white/10 space-y-4 shadow-xl relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 opacity-10 text-white pointer-events-none">
                <Route size={150} />
              </div>
              <h3 className="font-serif text-xl font-black text-white">Platouri Festive Bucovinene?</h3>
              <p className="text-xs leading-relaxed text-white/80">
                Pregătești o nuntă, o cumătrie, un praznic sau o masă de sărbătoare și dorești platouri autentice, proaspăt feliate cu mezeluri tradiționale de înaltă calitate? Contactează direct magazinul de fabrică pentru precomenzi speciale personalizate.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-4 items-start sm:items-center text-xs font-bold text-white uppercase tracking-wider">
                <div className="flex items-center space-x-2">
                  <Phone size={14} className="text-amber-400" />
                  <span>0230 217 767 (Birou Fabrică)</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
