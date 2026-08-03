import React, { useState } from 'react';
import { BookOpen, Palette, CheckCircle2, Heart, Award, Compass, Copy, Check, Leaf } from 'lucide-react';
import { thesisData, colorPalette } from '../data/portfolioData';

export default function ThesisPaper() {
  const [activeTab, setActiveTab] = useState('concept');
  const [copiedHex, setCopiedHex] = useState(null);

  const tabs = [
    { id: 'concept', label: 'Concept & Abstract', icon: Leaf },
    { id: 'research', label: 'Lal Suhanra Research', icon: Compass },
    { id: 'objectives', label: 'Aim & Objectives', icon: CheckCircle2 },
    { id: 'colors', label: 'Color Spectrum', icon: Palette },
    { id: 'acknowledgement', label: 'Acknowledgement', icon: Heart },
  ];

  const handleCopyColor = (hex) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <section id="thesis" className="py-20 bg-[#040c08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#d4af37] font-semibold mb-3">
            <BookOpen className="w-4 h-4" />
            <span>Academic Thesis Documentation</span>
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-bold text-white tracking-tight">
            FOREST INSPIRED FASHION
          </h2>
          <p className="text-sm text-[#8ba892] mt-2 font-serif-editorial italic text-lg">
            "{thesisData.subtitle}" — Submitted by {thesisData.submittedBy}
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-4" />
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 border-b border-[#d4af37]/20 pb-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-sans-modern font-semibold uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#d4af37] to-[#b38f2a] text-[#07120c] shadow-lg shadow-[#d4af37]/20'
                    : 'bg-[#0e2619]/60 text-gray-300 hover:bg-[#1b3b2b] hover:text-[#d4af37] border border-[#d4af37]/15'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#07120c]' : 'text-[#d4af37]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="glass-panel p-6 sm:p-10 rounded-2xl border border-[#d4af37]/25 shadow-2xl relative">
          {activeTab === 'concept' && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <span className="text-xs font-mono text-[#d4af37] uppercase tracking-widest">Thesis Concept Statement</span>
                <h3 className="font-serif-editorial text-3xl font-bold text-white mt-1 mb-4">
                  The Essence of the Peaceful Forest
                </h3>
                <blockquote className="p-5 border-l-4 border-[#d4af37] bg-[#0e2619]/60 italic font-serif-editorial text-xl text-[#8ba892] rounded-r-lg">
                  "{thesisData.conceptStatement}"
                </blockquote>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#d4af37]/15">
                <div>
                  <h4 className="font-serif-editorial text-2xl font-semibold text-white mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
                    Abstract
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed font-sans-modern">
                    {thesisData.abstract}
                  </p>
                </div>

                <div>
                  <h4 className="font-serif-editorial text-2xl font-semibold text-white mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
                    Introduction
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed font-sans-modern">
                    {thesisData.introduction}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'research' && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <span className="text-xs font-mono text-[#d4af37] uppercase tracking-widest">Case Study & Inspiration Source</span>
                <h3 className="font-serif-editorial text-3xl font-bold text-white mt-1 mb-4">
                  Lal Suhanra National Park Ecosystem
                </h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-sans-modern">
                  {thesisData.research}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="bg-[#0e2619]/60 p-4 rounded-xl border border-[#d4af37]/20">
                  <h4 className="font-serif-editorial text-xl font-bold text-[#d4af37] mb-1">Geographic Heritage</h4>
                  <p className="text-xs text-gray-300">Located near Bahawalpur, Punjab, Pakistan — bridging green woodlands, wetlands and desert landscape.</p>
                </div>
                <div className="bg-[#0e2619]/60 p-4 rounded-xl border border-[#d4af37]/20">
                  <h4 className="font-serif-editorial text-xl font-bold text-[#d4af37] mb-1">Textile Inspiration</h4>
                  <p className="text-xs text-gray-300">Intricate leaf skeletons, bark grooves, moss layers and sunbeam reflections transformed into weave structures.</p>
                </div>
                <div className="bg-[#0e2619]/60 p-4 rounded-xl border border-[#d4af37]/20">
                  <h4 className="font-serif-editorial text-xl font-bold text-[#d4af37] mb-1">Sustainable Objective</h4>
                  <p className="text-xs text-gray-300">Promoting Pakistan's natural ecosystem through contemporary wearable fashion art.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'objectives' && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <span className="text-xs font-mono text-[#d4af37] uppercase tracking-widest">Thesis Direction</span>
                <h3 className="font-serif-editorial text-3xl font-bold text-white mt-1 mb-2">
                  Aim & Project Objectives
                </h3>
                <p className="text-base text-[#8ba892] font-serif-editorial italic">
                  <strong>AIM:</strong> {thesisData.aim}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {thesisData.objectives.map((obj, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-[#0e2619]/60 border border-[#d4af37]/20">
                    <div className="w-8 h-8 rounded-full bg-[#1b3b2b] border border-[#d4af37]/40 flex items-center justify-center font-bold text-xs text-[#d4af37] flex-shrink-0">
                      0{idx + 1}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1">Objective {idx + 1}</h4>
                      <p className="text-xs text-gray-300 leading-relaxed font-sans-modern">{obj}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'colors' && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <span className="text-xs font-mono text-[#d4af37] uppercase tracking-widest">Color Story & Symbolism</span>
                <h3 className="font-serif-editorial text-3xl font-bold text-white mt-1 mb-2">
                  Forest Palette Spectrum
                </h3>
                <p className="text-sm text-gray-300">
                  Green represents life, freshness, and harmony. Brown symbolizes tree bark, earth, and stability. Beige represents balance and simplicity. Click any color swatch to copy its HEX code.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {colorPalette.map((color, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleCopyColor(color.hex)}
                    className="group cursor-pointer bg-[#0e2619]/70 rounded-xl overflow-hidden border border-[#d4af37]/20 hover:border-[#d4af37] transition-all hover:scale-105 shadow-xl"
                  >
                    {/* Swatch Header */}
                    <div
                      className="h-28 w-full p-3 flex justify-between items-start transition-transform duration-300"
                      style={{ backgroundColor: color.hex }}
                    >
                      <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-black/60 text-white backdrop-blur-sm">
                        {color.type}
                      </span>
                      <button className="p-1.5 rounded bg-black/60 text-white hover:bg-black transition-colors">
                        {copiedHex === color.hex ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    {/* Swatch Info */}
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif-editorial text-xl font-bold text-white">{color.name}</h4>
                        <span className="font-mono text-xs text-[#d4af37] font-semibold">{color.hex}</span>
                      </div>
                      <p className="text-xs text-gray-300 mt-2 font-sans-modern leading-relaxed">
                        {color.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'acknowledgement' && (
            <div className="space-y-6 animate-fade-in text-center max-w-3xl mx-auto py-4">
              <div className="w-16 h-16 rounded-full bg-[#1b3b2b] border border-[#d4af37]/40 mx-auto flex items-center justify-center text-[#d4af37]">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="font-serif-editorial text-3xl font-bold text-white">
                Acknowledgement & Gratitude
              </h3>
              <p className="font-serif-editorial italic text-xl text-gray-200 leading-relaxed">
                "{thesisData.acknowledgement}"
              </p>
              <div className="pt-4 border-t border-[#d4af37]/20 flex flex-col items-center">
                <span className="font-serif-editorial text-2xl text-[#d4af37] font-semibold">{designerInfo.name}</span>
                <span className="text-xs text-[#8ba892] uppercase tracking-widest">{designerInfo.degree} • IUB</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
