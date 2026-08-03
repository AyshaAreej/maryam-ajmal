import React from 'react';
import { Sparkles, ArrowDown, Award, BookOpen, Layers, Camera, CheckCircle2, UserCheck } from 'lucide-react';
import { thesisData, designerInfo } from '../data/portfolioData';

export default function Hero({ onOpenMediaUpload, onScrollToBoards }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Image with Ambient Fog Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero.png"
          alt="Forest Inspired Fashion Hero"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75 contrast-110 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07120c] via-[#07120c]/70 to-[#07120c]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-transparent via-[#07120c]/40 to-[#07120c]" />
      </div>

      {/* Decorative Forest Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#1b3b2b]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Thesis Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4af37]/30 bg-[#07120c]/80 backdrop-blur-md text-[#d4af37] text-xs font-sans-modern font-semibold tracking-widest uppercase mb-6 shadow-xl animate-fade-in">
          <Sparkles className="w-4 h-4 text-[#d4af37] animate-pulse" />
          <span>BS Fashion Design Thesis Project</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
          <span>Batch 2021 – 2025</span>
        </div>

        {/* Title & Subtitle */}
        <h1 className="font-serif-editorial text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-none mb-4 drop-shadow-2xl">
          FOREST INSPIRED <br />
          <span className="font-display italic text-transparent bg-clip-text bg-gradient-to-r from-[#e6c65b] via-[#d4af37] to-[#8da892]">
            FASHION COLLECTION
          </span>
        </h1>

        <p className="text-lg sm:text-xl font-serif-editorial italic text-[#8ba892] max-w-3xl mx-auto mb-6 tracking-wide">
          "{thesisData.subtitle}" — Transmuting the serene flora, tree textures & tranquil greenery of Lal Suhanra National Park into contemporary wearable couture.
        </p>

        {/* Submitted By Ribbon */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-300 max-w-2xl mx-auto mb-10 border-y border-[#d4af37]/20 py-3 bg-[#0e2619]/40 backdrop-blur-sm rounded-lg">
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-[#d4af37]" />
            <span className="text-gray-400">Designer:</span>
            <strong className="text-white font-serif-editorial text-lg tracking-wide">{designerInfo.name}</strong>
          </div>
          <span className="hidden sm:inline text-[#d4af37]/50">•</span>
          <div>
            <span className="text-gray-400">Degree:</span>
            <span className="text-[#8ba892] ml-1">{designerInfo.degree}</span>
          </div>
          <span className="hidden sm:inline text-[#d4af37]/50">•</span>
          <div>
            <span className="text-gray-400">Institution:</span>
            <span className="text-gray-200 ml-1">The Islamia University of Bahawalpur</span>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center items-center gap-4 mb-16">
          <button
            onClick={onScrollToBoards}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#e6c65b] to-[#b38f2a] text-[#07120c] font-sans-modern font-bold text-sm tracking-wider uppercase hover:scale-105 transition-all shadow-xl shadow-[#d4af37]/20 flex items-center gap-2"
          >
            <Layers className="w-4 h-4" />
            <span>Explore Design Boards</span>
          </button>

          <button
            onClick={onOpenMediaUpload}
            className="px-7 py-3.5 rounded-full border border-[#d4af37]/40 bg-[#0e2619]/80 text-[#d4af37] font-sans-modern font-semibold text-sm tracking-wider uppercase hover:bg-[#1b3b2b] hover:border-[#d4af37] transition-all flex items-center gap-2 shadow-lg backdrop-blur-md"
          >
            <Camera className="w-4 h-4" />
            <span>Add / View Thesis Videos</span>
          </button>
        </div>

        {/* Key Metrics / Highlights Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="glass-panel p-4 rounded-xl border border-[#d4af37]/20">
            <span className="block font-serif-editorial text-3xl font-bold text-[#d4af37]">06</span>
            <span className="text-xs uppercase tracking-widest text-gray-300 font-sans-modern">Design Boards</span>
            <span className="block text-[10px] text-[#8ba892] mt-0.5">Mood to Technical Flats</span>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-[#d4af37]/20">
            <span className="block font-serif-editorial text-3xl font-bold text-[#d4af37]">03</span>
            <span className="text-xs uppercase tracking-widest text-gray-300 font-sans-modern">Couture Outfits</span>
            <span className="block text-[10px] text-[#8ba892] mt-0.5">Full Front & Back Views</span>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-[#d4af37]/20">
            <span className="block font-serif-editorial text-3xl font-bold text-[#d4af37]">2.83</span>
            <span className="text-xs uppercase tracking-widest text-gray-300 font-sans-modern">Total CGPA</span>
            <span className="block text-[10px] text-[#8ba892] mt-0.5">4-Year Degree Record</span>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-[#d4af37]/20">
            <span className="block font-serif-editorial text-3xl font-bold text-[#d4af37]">UNESCO</span>
            <span className="text-xs uppercase tracking-widest text-gray-300 font-sans-modern">Inspiration</span>
            <span className="block text-[10px] text-[#8ba892] mt-0.5">Lal Suhanra Reserve</span>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#profile"
            className="w-10 h-10 rounded-full border border-[#d4af37]/30 bg-[#0e2619]/60 flex items-center justify-center text-[#d4af37] hover:bg-[#d4af37] hover:text-[#07120c] transition-all animate-bounce"
            aria-label="Scroll to Profile"
          >
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
