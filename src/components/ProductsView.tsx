/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Flame, 
  Award, 
  SlidersHorizontal, 
  Eye, 
  X, 
  ShieldAlert, 
  CheckCircle, 
  TableProperties, 
  Info, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';

interface ProductsViewProps {
  initialProductId?: string;
  clearInitialProduct?: () => void;
}

// Function to dynamically generate flavor matrices based on product traits
const getFlavorProfile = (id: string) => {
  switch (id) {
    case 'salam-de-casa':
      return { smoke: 90, garlic: 85, maturation: 80, tenderness: 75, wood: 'Fag Uscat' };
    case 'carnati-trandafir':
      return { smoke: 80, garlic: 75, maturation: 50, tenderness: 85, wood: 'Fag + Cireș' };
    case 'pastrama-porc':
      return { smoke: 85, garlic: 90, maturation: 70, tenderness: 95, wood: 'Fag (La Rece)' };
    case 'muschi-file':
      return { smoke: 65, garlic: 30, maturation: 75, tenderness: 90, wood: 'Fag Uscat' };
    case 'toba-de-casa':
      return { smoke: 0, garlic: 90, maturation: 40, tenderness: 80, wood: 'Cazan (Neafumat)' };
    case 'rulada-pui':
      return { smoke: 70, garlic: 50, maturation: 45, tenderness: 90, wood: 'Fag + Cireș' };
    case 'mici-traditionali':
      return { smoke: 0, garlic: 95, maturation: 20, tenderness: 95, wood: 'Grătar (Neafumat)' };
    case 'salam-demisec-poiana':
      return { smoke: 95, garlic: 60, maturation: 90, tenderness: 70, wood: 'Stejar + Fag' };
    case 'salam-victoria':
      return { smoke: 60, garlic: 50, maturation: 50, tenderness: 80, wood: 'Fag Uscat' };
    case 'sunca-presata':
      return { smoke: 0, garlic: 30, maturation: 45, tenderness: 95, wood: 'Fiert (Neafumat)' };
    case 'cremwursti-pui':
      return { smoke: 50, garlic: 35, maturation: 30, tenderness: 95, wood: 'Cireș Dulce' };
    case 'pate-casa':
      return { smoke: 0, garlic: 40, maturation: 30, tenderness: 98, wood: 'Copt (Neafumat)' };
    default:
      return { smoke: 70, garlic: 60, maturation: 50, tenderness: 80, wood: 'Fag Uscat' };
  }
};

export default function ProductsView({ initialProductId, clearInitialProduct }: ProductsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('toate');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  // If we came from Home with a highlighted product, open it
  useEffect(() => {
    if (initialProductId) {
      const prod = PRODUCTS.find(p => p.id === initialProductId);
      if (prod) {
        setActiveProduct(prod);
      }
      if (clearInitialProduct) {
        clearInitialProduct();
      }
    }
  }, [initialProductId]);

  const categories = [
    { id: 'toate', label: 'Toate Produsele' },
    { id: 'salamuri', label: 'Salamuri' },
    { id: 'cârnați', label: 'Cârnați & Mici' },
    { id: 'specialități', label: 'Șunci & Specialități' },
    { id: 'afumături', label: 'Tobă & Afumături' },
    { id: 'paté', label: 'Paté' },
  ];

  // Filters logic
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'toate' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.ingredients.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-bg-cream min-h-screen pt-32 sm:pt-36 lg:pt-40 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red font-display">COLECȚIA CARPATIS</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-black tracking-tight text-brand-wood mt-2 leading-tight">
            Mezeluri <span className="italic font-normal text-brand-red font-serif">Cinstite</span> din Bucovina
          </h1>
          <p className="text-brand-wood/70 font-sans mt-3 text-sm sm:text-base leading-relaxed">
            Fiecare rețetă are la bază ingrediente pure, bucăți întregi de carne atent fasonate și fum obținut prin arderea lentă a lemnului de fag și cireș.
          </p>
        </div>

        {/* Toolbar: Search & Filters */}
        <div className="bg-white/40 backdrop-blur-md border border-brand-wood/10 rounded-2xl p-6 sm:p-8 mb-12 shadow-sm space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-grow max-w-lg">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-brand-wood/40" size={16} />
              <input
                type="text"
                placeholder="Caută un produs (ex: Salam de Casă, Pastramă, Usturoi...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-brand-wood/10 text-brand-wood placeholder-brand-wood/40 text-sm py-3 pl-11 pr-10 rounded-full focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-brand-wood/50 hover:text-brand-red cursor-pointer"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Indicator badge count */}
            <div className="text-xs font-mono text-brand-wood/60 lg:text-right">
              Afișate: <strong className="text-brand-wood font-sans font-bold">{filteredProducts.length}</strong> din {PRODUCTS.length} preparate tradiționale
            </div>

          </div>

          {/* Category Tabs with layout animated capsule backplate */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-brand-wood/5 pt-6">
            <SlidersHorizontal size={14} className="text-brand-wood/50 mr-2 hidden sm:block" />
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative text-[10px] sm:text-xs uppercase font-extrabold tracking-widest px-4 py-2.5 rounded-full transition-all cursor-pointer ${
                    isSelected ? 'text-white' : 'text-brand-wood hover:text-brand-red bg-white/40 border border-brand-wood/5'
                  }`}
                >
                  <span className="relative z-10">{cat.label}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      className="absolute inset-0 bg-brand-red rounded-full -z-0 shadow-md"
                      transition={{ type: 'spring', stiffness: 150, damping: 18 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        <AnimatePresence mode="wait">
          {filteredProducts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-20 bg-white border border-brand-wood/5 rounded-2xl shadow-xl max-w-md mx-auto"
            >
              <ShieldAlert size={48} className="text-brand-red mx-auto mb-4 animate-bounce" />
              <h3 className="font-serif text-xl font-bold text-brand-wood">Niciun produs găsit</h3>
              <p className="text-sm text-brand-wood/70 font-sans mt-2 px-6">
                Nu am găsit preparate care să conțină "{searchQuery}". Încearcă un alt cuvânt cheie sau resetează filtrele.
              </p>
              <button
                onClick={() => { setSelectedCategory('toate'); setSearchQuery(''); }}
                className="mt-6 bg-brand-forest hover:bg-brand-forest-light text-bg-cream text-[10px] uppercase font-bold tracking-widest px-6 py-3.5 rounded-full transition-all cursor-pointer shadow-md"
              >
                Resetează Căutarea
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products Grid with Layout Animation */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, type: 'spring', stiffness: 140, damping: 18 }}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
                onClick={() => setActiveProduct(product)}
              >
                <div className="bg-white border border-brand-wood/5 group-hover:border-brand-red/30 group-hover:ring-1 group-hover:ring-brand-red/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col h-full relative">
                  
                  {/* Signature Ribbon Accent */}
                  {product.isSignature && (
                    <div className="absolute top-4 right-4 z-10 bg-brand-forest text-bg-cream text-[9px] uppercase font-bold tracking-widest px-2.5 py-1.5 rounded-lg shadow-md flex items-center space-x-1">
                      <Award size={10} className="text-amber-400" />
                      <span>Semnătură</span>
                    </div>
                  )}

                  {/* Product Image */}
                  <div className="relative aspect-[4/3] bg-bg-clay overflow-hidden border-b border-brand-wood/5">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                    {/* Hover detail trigger */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-wood/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <button className="bg-white text-brand-wood hover:bg-brand-red hover:text-white font-sans text-[10px] uppercase font-extrabold tracking-widest px-5 py-2.5 rounded-full shadow-lg transition-all flex items-center space-x-1.5 cursor-pointer mx-auto">
                        <Eye size={12} />
                        <span>Detalii Rețetă</span>
                      </button>
                    </div>
                  </div>

                  {/* Info Block */}
                  <div className="p-7 flex-grow flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] uppercase font-extrabold tracking-widest text-brand-red block mb-1">
                        {product.category}
                      </span>
                      <h3 className="font-serif text-lg font-black text-brand-wood leading-tight group-hover:text-brand-red transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-brand-wood/70 font-sans mt-2.5 leading-relaxed">
                        {product.description.substring(0, 115)}...
                      </p>
                    </div>

                    {/* Micro Nutrition Bars */}
                    <div className="mt-6 pt-5 border-t border-brand-wood/5 space-y-3.5">
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-[10px] font-sans">
                          <span className="text-brand-wood/60 font-semibold">Proteine / 100g:</span>
                          <span className="font-mono text-brand-wood font-extrabold">{product.nutrition.protein}g</span>
                        </div>
                        <div className="w-full bg-brand-wood/5 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-brand-forest h-full rounded-full"
                            style={{ width: `${Math.min((product.nutrition.protein / 25) * 100, 100)}%` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-[10px] font-sans">
                          <span className="text-brand-wood/60 font-semibold">Grăsimi / 100g:</span>
                          <span className="font-mono text-brand-wood font-extrabold">{product.nutrition.fat}g</span>
                        </div>
                        <div className="w-full bg-brand-wood/5 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-brand-red-light h-full rounded-full"
                            style={{ width: `${Math.min((product.nutrition.fat / 35) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Trigger actions */}
                    <button className="w-full border border-brand-wood/10 hover:border-brand-red hover:bg-brand-red/5 text-brand-wood hover:text-brand-red text-[10px] uppercase font-extrabold tracking-widest py-3 mt-6 rounded-full transition-all cursor-pointer text-center font-sans">
                      Vezi Ingrediente & Analiză
                    </button>

                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* 5. Detailed Product Sheet Overlay Modal inside AnimatePresence */}
      <AnimatePresence>
        {activeProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            
            {/* Modal Backdrop overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProduct(null)}
              className="absolute inset-0 bg-brand-wood/80 backdrop-blur-md"
            />

            {/* Modal Box wrapper */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 26, stiffness: 140 }}
              className="bg-bg-cream max-w-5xl w-full rounded-3xl overflow-hidden shadow-2xl border border-white/20 relative my-8 z-10"
            >
              
              {/* Close Button floating top right */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveProduct(null)}
                className="absolute top-4 right-4 z-50 bg-brand-wood text-bg-cream hover:bg-brand-red p-2.5 rounded-full transition-all cursor-pointer shadow-lg border border-white/10"
                aria-label="Închide fereastra"
              >
                <X size={16} />
              </motion.button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                
                {/* Left side: Product image & Smoke indicator banner */}
                <div className="relative aspect-square md:aspect-auto md:h-full min-h-[350px] bg-bg-clay border-r border-brand-wood/10">
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    className="w-full h-full object-cover filter contrast-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating visual badge for Smoke Type */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-wood/90 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                    <div className="flex items-center space-x-2 text-amber-400 text-xs uppercase font-extrabold tracking-wider">
                      <Flame size={14} className="animate-pulse" />
                      <span>Metodă de afumare</span>
                    </div>
                    <p className="text-sm font-serif italic text-white/95 mt-1">
                      "{activeProduct.smokeType}"
                    </p>
                  </div>
                </div>

                {/* Right side: Informative Content with interactive Flavor Matrix */}
                <div className="p-8 sm:p-10 space-y-6 max-h-[85vh] overflow-y-auto scrollbar-thin">
                  <div>
                    <span className="text-xs uppercase font-extrabold tracking-widest text-brand-red">
                      {activeProduct.category}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3.5xl font-black text-brand-wood leading-tight mt-1">
                      {activeProduct.name}
                    </h2>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-wood/50 font-sans">
                      Descrierea Preparatului
                    </h4>
                    <p className="text-sm font-sans text-brand-wood/80 leading-relaxed">
                      {activeProduct.description}
                    </p>
                  </div>

                  {/* Sensory Flavor Matrix Display */}
                  <div className="space-y-4 bg-white/40 border border-brand-wood/10 p-5 rounded-2xl">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-wood/60 font-sans flex items-center space-x-1.5 border-b border-brand-wood/5 pb-2">
                      <SlidersHorizontal size={12} className="text-brand-red" />
                      <span>Matricea Senzorială a Gustului (Artizanal)</span>
                    </h4>

                    {(() => {
                      const profile = getFlavorProfile(activeProduct.id);
                      return (
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <div className="flex justify-between text-[11px] font-sans font-semibold text-brand-wood/70">
                              <span>Intensitate Fum Natural ({profile.wood}):</span>
                              <span>{profile.smoke}%</span>
                            </div>
                            <div className="h-1.5 bg-brand-wood/5 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${profile.smoke}%` }}
                                className="h-full bg-orange-500 rounded-full"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <div className="flex justify-between text-[11px] font-sans font-semibold text-brand-wood/70">
                              <span>Usturoi Proaspăt & Condimente:</span>
                              <span>{profile.garlic}%</span>
                            </div>
                            <div className="h-1.5 bg-brand-wood/5 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${profile.garlic}%` }}
                                className="h-full bg-brand-red rounded-full"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <div className="flex justify-between text-[11px] font-sans font-semibold text-brand-wood/70">
                              <span>Timp de Maturare & Zvântare:</span>
                              <span>{profile.maturation}%</span>
                            </div>
                            <div className="h-1.5 bg-brand-wood/5 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${profile.maturation}%` }}
                                className="h-full bg-brand-forest rounded-full"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <div className="flex justify-between text-[11px] font-sans font-semibold text-brand-wood/70">
                              <span>Suculență & Textură Carne:</span>
                              <span>{profile.tenderness}%</span>
                            </div>
                            <div className="h-1.5 bg-brand-wood/5 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${profile.tenderness}%` }}
                                className="h-full bg-amber-500 rounded-full"
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Clean Ingredients decking */}
                  <div className="space-y-3 bg-white/40 border border-brand-wood/10 p-5 rounded-2xl">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-wood/60 font-sans flex items-center space-x-1.5">
                      <CheckCircle size={12} className="text-brand-forest" />
                      <span>Ingrediente curate utilizate:</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProduct.ingredients.map((ing, i) => (
                        <motion.span 
                          whileHover={{ scale: 1.05, border: '1px solid rgba(185,28,28,0.3)' }}
                          key={i} 
                          className="text-xs bg-white text-brand-wood border border-brand-wood/5 px-3.5 py-1.5 rounded-full font-semibold shadow-sm cursor-default"
                        >
                          {ing}
                        </motion.span>
                      ))}
                    </div>
                    <div className="flex items-center space-x-1 pt-1 text-[10px] text-brand-wood/50 font-sans italic">
                      <Info size={10} className="text-brand-forest shrink-0" />
                      <span>Fără amelioratori, fără soia sau MDM (carne separată mecanic).</span>
                    </div>
                  </div>

                  {/* Declarație Nutrițională */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-wood/60 font-sans flex items-center space-x-1.5">
                      <TableProperties size={12} className="text-brand-red" />
                      <span>Declarație Nutrițională (la 100g)</span>
                    </h4>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="bg-white border border-brand-wood/10 p-3.5 rounded-xl text-center">
                        <span className="block text-[9px] uppercase font-bold text-brand-wood/40 font-sans">Energie</span>
                        <strong className="block text-sm font-mono text-brand-wood mt-1">{activeProduct.nutrition.calories} kcal</strong>
                      </div>

                      <div className="bg-white border border-brand-wood/10 p-3.5 rounded-xl text-center">
                        <span className="block text-[9px] uppercase font-bold text-brand-wood/40 font-sans">Proteine</span>
                        <strong className="block text-sm font-mono text-brand-forest mt-1">{activeProduct.nutrition.protein}g</strong>
                      </div>

                      <div className="bg-white border border-brand-wood/10 p-3.5 rounded-xl text-center">
                        <span className="block text-[9px] uppercase font-bold text-brand-wood/40 font-sans">Grăsimi</span>
                        <strong className="block text-sm font-mono text-brand-red mt-1">{activeProduct.nutrition.fat}g</strong>
                      </div>

                      <div className="bg-white border border-brand-wood/10 p-3.5 rounded-xl text-center">
                        <span className="block text-[9px] uppercase font-bold text-brand-wood/40 font-sans">Carbohidr.</span>
                        <strong className="block text-sm font-mono text-brand-wood mt-1">{activeProduct.nutrition.carbs}g</strong>
                      </div>
                    </div>

                    {activeProduct.nutrition.salt && (
                      <div className="flex justify-between items-center bg-white border border-brand-wood/10 px-4 py-2.5 rounded-xl text-xs font-sans">
                        <span className="text-brand-wood/60">Sare marină adăugată:</span>
                        <strong className="font-mono text-brand-wood font-extrabold">{activeProduct.nutrition.salt}g</strong>
                      </div>
                    )}
                  </div>

                  {/* Bottom legal info */}
                  <div className="pt-2 border-t border-brand-wood/5 flex items-center justify-between text-[10px] text-brand-wood/55 font-sans">
                    <span>S.C. CARPATIS S.R.L.</span>
                    <span>Fabricat artizanal în Bucovina</span>
                  </div>

                </div>

              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
