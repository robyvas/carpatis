/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  ChevronRight, 
  Heart, 
  ArrowLeft, 
  Share2, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { BLOG_POSTS } from '../data';
import { BlogPost } from '../types';

export default function BlogView() {
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({ '1': 42, '2': 18, '3': 29 });
  const [likedList, setLikedList] = useState<Record<string, boolean>>({});

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedList[id]) {
      setLikes(prev => ({ ...prev, [id]: prev[id] - 1 }));
      setLikedList(prev => ({ ...prev, [id]: false }));
    } else {
      setLikes(prev => ({ ...prev, [id]: prev[id] + 1 }));
      setLikedList(prev => ({ ...prev, [id]: true }));
    }
  };

  const featuredPost = BLOG_POSTS[0];
  const gridPosts = BLOG_POSTS.slice(1);

  return (
    <div className="bg-bg-cream min-h-screen pt-32 sm:pt-36 lg:pt-40 pb-16 selection:bg-brand-red selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red font-display">CAIETUL DE REȚETE & SFATURI</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-black tracking-tight text-brand-wood mt-2 leading-tight">
            Povești de la <span className="italic font-normal text-brand-red font-serif">Afumătoare</span>
          </h1>
          <p className="text-brand-wood/70 font-sans mt-3 text-sm sm:text-base leading-relaxed">
            Secrete culinare bucovinene, instrucțiuni pas cu pas de la maistrul nostru mezelar și rețete gata de încercat în familie.
          </p>
        </div>

        {/* Dynamic transition container */}
        <AnimatePresence mode="wait">
          {!activeArticle ? (
            <motion.div
              key="blog-list"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-16"
            >
              {/* Featured Post */}
              {featuredPost && (
                <motion.div 
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  onClick={() => setActiveArticle(featuredPost)}
                  className="bg-white border border-brand-wood/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer grid grid-cols-1 lg:grid-cols-12 group"
                >
                  
                  {/* Featured Image */}
                  <div className="lg:col-span-7 relative h-[280px] sm:h-[420px] bg-bg-clay border-r border-brand-wood/5 overflow-hidden">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 filter contrast-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-brand-red text-white text-[9px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-lg shadow-md flex items-center space-x-1.5 font-sans">
                      <Sparkles size={11} className="animate-pulse" />
                      <span>Articol Recomandat</span>
                    </div>
                  </div>

                  {/* Featured Content */}
                  <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 text-[10px] font-mono text-brand-wood/50">
                        <span className="text-brand-red font-sans font-black uppercase tracking-wider">{featuredPost.category}</span>
                        <span>•</span>
                        <span className="flex items-center space-x-1">
                          <Calendar size={11} />
                          <span>{featuredPost.date}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center space-x-1">
                          <Clock size={11} />
                          <span>{featuredPost.readTime}</span>
                        </span>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl font-black text-brand-wood leading-tight group-hover:text-brand-red transition-colors">
                        {featuredPost.title}
                      </h2>

                      <p className="text-xs sm:text-sm text-brand-wood/70 font-sans leading-relaxed">
                        {featuredPost.summary}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-brand-wood/5 flex items-center justify-between mt-6">
                      <span className="text-xs uppercase tracking-widest font-extrabold text-brand-forest group-hover:text-brand-red transition-colors flex items-center space-x-1">
                        <span>Citește Articolul</span>
                        <ChevronRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                      </span>

                      {/* Likes Counter with bounce effect */}
                      <motion.button 
                        whileTap={{ scale: 0.85 }}
                        onClick={(e) => handleLike(featuredPost.id, e)}
                        className={`flex items-center space-x-1.5 text-xs font-sans font-semibold px-3 py-1.5 rounded-full cursor-pointer transition-all ${
                          likedList[featuredPost.id] ? 'text-brand-red bg-brand-red/5' : 'text-brand-wood/40 hover:text-brand-red'
                        }`}
                      >
                        <Heart size={14} fill={likedList[featuredPost.id] ? "currentColor" : "none"} />
                        <span>{likes[featuredPost.id]}</span>
                      </motion.button>
                    </div>

                  </div>

                </motion.div>
              )}

              {/* Secondary Grid Articles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {gridPosts.map((post) => (
                  <motion.div
                    whileHover={{ y: -6 }}
                    key={post.id}
                    onClick={() => setActiveArticle(post)}
                    className="bg-white border border-brand-wood/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col h-full group"
                  >
                    
                    {/* Image container */}
                    <div className="relative aspect-[16/10] bg-bg-clay overflow-hidden border-b border-brand-wood/5">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 filter contrast-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 bg-brand-wood/80 backdrop-blur-md text-bg-cream text-[9px] uppercase font-bold tracking-widest px-2.5 py-1.5 rounded-lg shadow-sm border border-white/10 font-sans">
                        {post.category}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-6 flex-grow flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3 text-[10px] font-mono text-brand-wood/50">
                          <span className="flex items-center space-x-1">
                            <Calendar size={10} />
                            <span>{post.date}</span>
                          </span>
                          <span>•</span>
                          <span className="flex items-center space-x-1">
                            <Clock size={10} />
                            <span>{post.readTime}</span>
                          </span>
                        </div>

                        <h3 className="font-serif text-xl font-bold text-brand-wood group-hover:text-brand-red transition-colors leading-snug">
                          {post.title}
                        </h3>

                        <p className="text-xs text-brand-wood/70 font-sans leading-relaxed">
                          {post.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-brand-wood/5 flex items-center justify-between">
                        <span className="text-xs uppercase tracking-widest font-extrabold text-brand-forest group-hover:text-brand-red transition-colors flex items-center space-x-1">
                          <span>Află mai multe</span>
                          <ChevronRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
                        </span>

                        <motion.button 
                          whileTap={{ scale: 0.85 }}
                          onClick={(e) => handleLike(post.id, e)}
                          className={`flex items-center space-x-1 text-xs p-1.5 rounded-full cursor-pointer transition-all ${
                            likedList[post.id] ? 'text-brand-red bg-brand-red/5' : 'text-brand-wood/40 hover:text-brand-red'
                          }`}
                        >
                          <Heart size={12} fill={likedList[post.id] ? "currentColor" : "none"} />
                          <span>{likes[post.id]}</span>
                        </motion.button>
                      </div>

                    </div>

                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            /* Immersive Full Article Reader */
            <motion.div
              key="article-reader"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 140 }}
              className="bg-white border border-brand-wood/10 rounded-3xl overflow-hidden shadow-2xl max-w-4xl mx-auto"
            >
              
              {/* Header cover image */}
              <div className="relative h-[240px] sm:h-[420px] bg-bg-clay">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover filter contrast-[1.03]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Back to Blog list button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-6 left-6 bg-brand-wood text-bg-cream hover:bg-brand-red px-4 py-2.5 rounded-full text-xs uppercase font-extrabold tracking-widest transition-all cursor-pointer flex items-center space-x-1.5 shadow-xl border border-white/10"
                >
                  <ArrowLeft size={12} />
                  <span>Către revistă</span>
                </motion.button>
              </div>

              {/* Reader body */}
              <div className="p-8 sm:p-12 space-y-8">
                
                <div className="border-b border-brand-wood/10 pb-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-brand-wood/50">
                    <span className="text-brand-red bg-brand-red/5 px-2.5 py-1 rounded-full font-sans font-black uppercase tracking-wider border border-brand-red/10">
                      {activeArticle.category}
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Calendar size={12} />
                      <span>{activeArticle.date}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Clock size={12} />
                      <span>{activeArticle.readTime}</span>
                    </span>
                  </div>

                  <h1 className="font-serif text-3xl sm:text-4.5xl font-black text-brand-wood leading-tight">
                    {activeArticle.title}
                  </h1>

                  <p className="text-sm sm:text-base font-sans italic text-brand-wood/75 font-semibold leading-relaxed border-l-2 border-brand-red pl-4 py-0.5">
                    {activeArticle.summary}
                  </p>
                </div>

                {/* Main text contents */}
                <div className="space-y-6 text-brand-wood/85 font-sans leading-relaxed text-sm sm:text-base">
                  {activeArticle.content.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Tags system */}
                <div className="pt-6 border-t border-brand-wood/10 space-y-3">
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-wood/50 font-sans">
                    Subiecte corelate:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeArticle.tags.map((tag, i) => (
                      <span key={i} className="text-xs bg-bg-clay text-brand-wood px-3.5 py-1.5 rounded-full border border-brand-wood/5 font-semibold shadow-sm">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Reader Footer bar */}
                <div className="pt-6 border-t border-brand-wood/10 flex items-center justify-between text-xs sm:text-sm font-sans">
                  
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => handleLike(activeArticle.id, e)}
                    className={`flex items-center space-x-2 px-4 py-2.5 rounded-full cursor-pointer transition-all shadow-sm ${
                      likedList[activeArticle.id] ? 'bg-brand-red text-white' : 'bg-bg-clay text-brand-wood/60 hover:text-brand-red'
                    }`}
                  >
                    <Heart size={14} fill={likedList[activeArticle.id] ? "currentColor" : "none"} />
                    <span>Apreciază Articol ({likes[activeArticle.id]})</span>
                  </motion.button>

                  <div className="text-brand-wood/40 text-[10px] uppercase font-bold tracking-widest">
                    S.C. CARPATIS S.R.L. · 1991
                  </div>

                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
