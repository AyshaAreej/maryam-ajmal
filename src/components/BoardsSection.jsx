import React, { useState } from 'react';
import { Layers, Eye, Sparkles, CheckCircle2, ChevronRight, Maximize2, Tag, Palette } from 'lucide-react';
import { portfolioBoards } from '../data/portfolioData';

export default function BoardsSection({ onOpenLightbox }) {
  const [selectedBoardId, setSelectedBoardId] = useState('mood-board');

  const selectedBoard = portfolioBoards.find(b => b.id === selectedBoardId) || portfolioBoards[0];

  return (
    <section id="boards" className="py-20 bg-[#07120c] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#d4af37] font-semibold mb-3">
            <Layers className="w-4 h-4" />
            <span>Curated Portfolio Flow</span>
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-6xl font-bold text-white tracking-tight">
            THE 6 DESIGN BOARDS
          </h2>
          <p className="text-sm text-[#8ba892] mt-2 font-serif-editorial italic text-lg">
            From atmospheric inspiration & raw materials to motif refinement & technical flats
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-4" />
        </div>

        {/* Board Switcher Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {portfolioBoards.map((board) => {
            const isSelected = selectedBoardId === board.id;
            return (
              <button
                key={board.id}
                onClick={() => setSelectedBoardId(board.id)}
                className={`p-4 rounded-xl text-left transition-all relative overflow-hidden border ${
                  isSelected
                    ? 'bg-[#1b3b2b] border-[#d4af37] text-white shadow-xl shadow-[#d4af37]/10 scale-105'
                    : 'bg-[#0e2619]/60 border-[#d4af37]/15 text-gray-300 hover:border-[#d4af37]/40 hover:bg-[#1b3b2b]/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-mono font-bold ${isSelected ? 'text-[#d4af37]' : 'text-gray-400'}`}>
                    BOARD {board.number}
                  </span>
                  {isSelected && <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />}
                </div>
                <h3 className="font-serif-editorial text-base font-semibold truncate">
                  {board.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Main Board Showcase Display */}
        <div className="glass-panel p-6 sm:p-10 rounded-2xl border border-[#d4af37]/25 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Board Visual Canvas */}
            <div className="lg:col-span-7 relative group">
              <div className="relative rounded-xl overflow-hidden border-2 border-[#d4af37]/30 bg-[#040c08] shadow-2xl">
                <img
                  src={selectedBoard.image}
                  alt={selectedBoard.title}
                  className="w-full h-[400px] sm:h-[480px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                
                {/* Zoom Trigger Button */}
                <button
                  onClick={() => onOpenLightbox(selectedBoard.image, `${selectedBoard.title} - ${selectedBoard.subtitle}`)}
                  className="absolute bottom-4 right-4 px-4 py-2 rounded-full bg-[#07120c]/80 backdrop-blur-md border border-[#d4af37]/40 text-[#d4af37] text-xs font-semibold flex items-center gap-2 hover:bg-[#d4af37] hover:text-[#07120c] transition-all shadow-xl"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>View Full Board</span>
                </button>

                {/* Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#07120c]/90 backdrop-blur-md border border-[#d4af37]/30 text-[#d4af37] text-xs font-mono font-bold">
                  BOARD {selectedBoard.number}
                </div>
              </div>
            </div>

            {/* Board Details & Specifications */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-[#d4af37] font-semibold">
                  {selectedBoard.subtitle}
                </span>
                <h3 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-white mt-1 mb-3">
                  {selectedBoard.title}
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed font-sans-modern">
                  {selectedBoard.description}
                </p>
              </div>

              {/* Dynamic Content depending on Board Type */}
              {selectedBoard.includes && (
                <div className="space-y-3 pt-4 border-t border-[#d4af37]/20">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Included Elements</h4>
                  <ul className="space-y-2">
                    {selectedBoard.includes.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-gray-200">
                        <CheckCircle2 className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedBoard.fabricsList && (
                <div className="space-y-3 pt-4 border-t border-[#d4af37]/20">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Selected Fabrics & Rationale</h4>
                  <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                    {selectedBoard.fabricsList.map((f, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-[#0e2619]/70 border border-[#d4af37]/15">
                        <div className="flex items-center justify-between text-xs font-bold text-white mb-1">
                          <span>{f.name}</span>
                          <span className="text-[10px] text-[#d4af37]">{f.texture}</span>
                        </div>
                        <p className="text-[11px] text-gray-300">{f.selectionReason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedBoard.texturesList && (
                <div className="space-y-3 pt-4 border-t border-[#d4af37]/20">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Surface Manipulations</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedBoard.texturesList.map((t, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-[#0e2619]/70 border border-[#d4af37]/15">
                        <span className="block text-xs font-bold text-[#d4af37]">{t.type}</span>
                        <span className="text-[10px] text-gray-300">{t.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedBoard.steps && (
                <div className="space-y-3 pt-4 border-t border-[#d4af37]/20">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Motif Refinement Steps</h4>
                  <div className="space-y-2">
                    {selectedBoard.steps.map((s, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-[#0e2619]/70 border border-[#d4af37]/15 flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#1b3b2b] text-[#d4af37] font-mono text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <div>
                          <strong className="text-xs text-white block">{s.step}</strong>
                          <span className="text-[11px] text-gray-300">{s.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Button */}
              <div className="pt-4">
                <button
                  onClick={() => onOpenLightbox(selectedBoard.image, selectedBoard.title)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#1b3b2b] via-[#234936] to-[#0e2619] border border-[#d4af37]/40 text-[#d4af37] text-xs font-bold tracking-widest uppercase hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-[#07120c] transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <Eye className="w-4 h-4" />
                  <span>Inspect High-Resolution Board</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
