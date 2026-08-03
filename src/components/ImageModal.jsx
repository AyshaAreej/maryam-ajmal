import React, { useEffect } from 'react';
import { X, ZoomIn, Download } from 'lucide-react';

export default function ImageModal({ imageSrc, title, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!imageSrc) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-xl animate-fade-in no-print">
      {/* Background Click overlay */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Container */}
      <div className="relative z-10 max-w-6xl w-full max-h-[90vh] bg-[#07120c] rounded-2xl border border-[#d4af37]/40 shadow-2xl flex flex-col overflow-hidden">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#d4af37]/20 bg-[#0e2619]/90">
          <div className="flex items-center gap-2">
            <ZoomIn className="w-4 h-4 text-[#d4af37]" />
            <h3 className="font-serif-editorial text-xl font-bold text-white tracking-wide">
              {title || "High Resolution Visual Inspection"}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={imageSrc}
              download="maryam_ajmal_thesis_board.png"
              className="p-2 rounded-full border border-[#d4af37]/30 bg-[#1b3b2b] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#07120c] transition-all text-xs flex items-center gap-1.5 px-3 font-semibold"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Image</span>
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#1b3b2b] text-gray-300 hover:text-white hover:bg-red-900/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Viewport */}
        <div className="p-4 flex-1 overflow-auto flex items-center justify-center bg-black/60 min-h-[400px]">
          <img
            src={imageSrc}
            alt={title || "Thesis Board Detail"}
            className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl border border-[#d4af37]/20"
          />
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 bg-[#0e2619] border-t border-[#d4af37]/20 flex items-center justify-between text-xs text-[#8ba892]">
          <span>Maryam Ajmal • BS Fashion Thesis Portfolio</span>
          <span>Click anywhere outside or press ESC to close</span>
        </div>
      </div>
    </div>
  );
}
