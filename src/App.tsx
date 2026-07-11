/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ProductsView from './components/ProductsView';
import AboutView from './components/AboutView';
import StoresView from './components/StoresView';
import BlogView from './components/BlogView';
import ContactView from './components/ContactView';
import LoadingScreen from './components/LoadingScreen';

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [currentView, setView] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | undefined>(undefined);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentView]);

  // Disable scroll when loader is active
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isLoading]);

  const handleSetSelectedProduct = (productId: string) => {
    setSelectedProductId(productId);
  };

  const clearSelectedProduct = () => {
    setSelectedProductId(undefined);
  };

  // Helper to render active view
  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <HomeView
            setView={setView}
            setSelectedProduct={handleSetSelectedProduct}
          />
        );
      case 'products':
        return (
          <ProductsView
            initialProductId={selectedProductId}
            clearInitialProduct={clearSelectedProduct}
          />
        );
      case 'about':
        return <AboutView />;
      case 'stores':
        return <StoresView />;
      case 'blog':
        return <BlogView />;
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeView
            setView={setView}
            setSelectedProduct={handleSetSelectedProduct}
          />
        );
    }
  };

  return (
    <>
      {/* Cinematic Preloader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <div className="flex flex-col min-h-screen bg-bg-cream text-brand-wood selection:bg-brand-red selection:text-white overflow-x-hidden">
        
        {/* Premium Header */}
        <Header currentView={currentView} setView={setView} />

        {/* Main Content Area with fluid slide-fade page transition */}
        <main className="flex-grow relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -15, filter: 'blur(4px)' }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="w-full"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Premium Footer */}
        <Footer setView={setView} />

      </div>
    </>
  );
}

