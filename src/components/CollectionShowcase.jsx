import React, { useState } from 'react';
import { Sparkles, Maximize2, Tag, Layers, Check, Palette, Eye } from 'lucide-react';
import { finalOutfits } from '../data/portfolioData';

export default function CollectionShowcase({ onOpenLightbox }) {
  const [activeOutfitId, setActiveOutfitId] = useState('look-1');

  const activeOutfit = finalOutfits.find(o => o.id === activeOutfitId) || finalOutfits[0];

  return (
    <section id="collection" className="py-20 bg-[#040c08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#d4af37] font-semibold mb-3">
            <Sparkles className="w-4 h-4 text-[#d4af37]" />
            <span>Official Graduate Fashion Illustrations</span>
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-6xl font-bold text-white tracking-tight">
            THE FINAL 3-PIECE COLLECTION
          </h2>
          <p className="text-sm text-[#8ba892] mt-2 font-serif-editorial italic text-lg">
            Original Hand Renderings & Garment Designs by Maryam Ajmal
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-4" />
        </div>

        {/* Full 3-Piece Overview Banner */}
        <div className="mb-12 glass-panel p-4 sm:p-6 rounded-2xl border border-[#d4af37]/30 text-center relative overflow-hidden group">
          <div className="relative max-w-4xl mx-auto rounded-xl overflow-hidden bg-white/95 p-4 shadow-2xl">
            <img
              src="/assets/illustrations.png"
              alt="Maryam Ajmal 3-Piece Forest Inspired Fashion Collection Illustrations"
              className="w-full h-auto object-contain max-h-[500px] mx-auto filter drop-shadow-md group-hover:scale-102 transition-transform duration-500"
            />
            <button
              onClick={() => onOpenLightbox('/assets/illustrations.png', 'Maryam Ajmal - Complete 3-Piece Fashion Collection Illustrations')}
              className="absolute bottom-6 right-6 px-4 py-2 rounded-full bg-[#07120c]/90 border border-[#d4af37] text-[#d4af37] text-xs font-bold flex items-center gap-2 hover:bg-[#d4af37] hover:text-[#07120c] transition-all shadow-xl backdrop-blur-md"
            >
              <Maximize2 className="w-4 h-4" />
              <span>Inspect Full High-Res Illustrations</span>
            </button>
          </div>
          <p className="text-xs text-[#8ba892] mt-3 font-mono">
            Original Fashion Collection Plate: Look 01 (Sunlight Canopy Gown), Look 02 (Forest Monarch Gown), Look 03 (Moss Co-Ord Set)
          </p>
        </div>

        {/* Outfit Selector Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {finalOutfits.map((outfit) => {
            const isActive = activeOutfitId === outfit.id;
            return (
              <button
                key={outfit.id}
                onClick={() => setActiveOutfitId(outfit.id)}
                className={`px-6 py-3 rounded-full text-xs font-sans-modern font-semibold uppercase tracking-wider transition-all border ${
                  isActive
                    ? 'bg-gradient-to-r from-[#d4af37] to-[#b38f2a] text-[#07120c] border-[#d4af37] shadow-xl shadow-[#d4af37]/20 scale-105'
                    : 'bg-[#0e2619]/60 text-gray-300 border-[#d4af37]/20 hover:border-[#d4af37]/50 hover:bg-[#1b3b2b]'
                }`}
              >
                {outfit.name.split(':')[0]}
              </button>
            );
          })}
        </div>

        {/* Active Outfit Detail Card */}
        <div className="glass-panel p-6 sm:p-10 rounded-2xl border border-[#d4af37]/25 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Illustration Display */}
            <div className="lg:col-span-5 relative group">
              <div className="relative rounded-xl overflow-hidden border-2 border-[#d4af37]/30 bg-white p-3 shadow-2xl">
                <img
                  src={activeOutfit.illustration}
                  alt={activeOutfit.name}
                  className="w-full h-[400px] sm:h-[460px] object-contain mx-auto"
                />
                <button
                  onClick={() => onOpenLightbox(activeOutfit.illustration, `${activeOutfit.name} - Fashion Illustration`)}
                  className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-[#07120c]/90 border border-[#d4af37] text-[#d4af37] text-xs font-semibold flex items-center gap-1.5 hover:bg-[#d4af37] hover:text-[#07120c] transition-all shadow-xl"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Enlarge Illustration</span>
                </button>
              </div>
            </div>

            {/* Garment Details & Specs */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-[#d4af37] font-semibold">
                  {activeOutfit.tagline}
                </span>
                <h3 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-white mt-1 mb-2">
                  {activeOutfit.name}
                </h3>
                <p className="text-sm font-serif-editorial italic text-[#8ba892]">
                  "{activeOutfit.inspiration}"
                </p>
              </div>

              {/* Construction Details */}
              <div className="bg-[#0e2619]/60 p-4 rounded-xl border border-[#d4af37]/20 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Garment Silhouette & Details</h4>
                <p className="text-xs text-gray-200 leading-relaxed font-sans-modern">
                  {activeOutfit.details}
                </p>
              </div>

              {/* Fabric Callout */}
              <div className="bg-[#0e2619]/60 p-4 rounded-xl border border-[#d4af37]/20 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Fabric & Material Specs</h4>
                <p className="text-xs text-[#d4af37] font-semibold">
                  {activeOutfit.fabrics}
                </p>
              </div>

              {/* Color Swatches */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Color Spectrum</h4>
                <div className="flex flex-wrap gap-2">
                  {activeOutfit.colors.map((c, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-full text-xs font-mono bg-[#1b3b2b] text-[#8ba892] border border-[#d4af37]/20">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
