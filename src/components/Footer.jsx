import React from 'react';
import { Feather, Phone, Mail, Instagram, ArrowUp, Sparkles, Heart } from 'lucide-react';
import { designerInfo, thesisData } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#040c08] border-t border-[#d4af37]/20 pt-16 pb-12 relative text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#d4af37]/15">
          {/* Column 1: Brand & Thesis Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-[#d4af37]/40 bg-[#0e2619] flex items-center justify-center text-[#d4af37]">
                <Feather className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif-editorial text-2xl font-semibold text-white tracking-wider">
                  MARYAM AJMAL
                </span>
                <span className="block text-[10px] tracking-widest text-[#8ba892] uppercase font-sans-modern">
                  Fashion Designer & Textile Artist
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-md font-sans-modern">
              BS Fashion Design Thesis Collection — inspired by the peaceful forest ecosystem, flora textures, and emerald greenery of Lal Suhanra National Park, Bahawalpur.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0e2619] border border-[#d4af37]/20 text-[11px] text-[#d4af37]">
              <Sparkles className="w-3 h-3" />
              <span>Bachelor Thesis Batch 2021 – 2025 • CGPA 2.83</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#d4af37]">Portfolio Sections</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#hero" className="hover:text-[#d4af37] transition-colors">Overview</a></li>
              <li><a href="#profile" className="hover:text-[#d4af37] transition-colors">Designer Profile & CV</a></li>
              <li><a href="#thesis" className="hover:text-[#d4af37] transition-colors">Thesis Paper & Abstract</a></li>
              <li><a href="#boards" className="hover:text-[#d4af37] transition-colors">The 6 Design Boards</a></li>
              <li><a href="#collection" className="hover:text-[#d4af37] transition-colors">Final 3-Piece Collection</a></li>
              <li><a href="#media-hub" className="hover:text-[#d4af37] transition-colors">Videos & Media Hub</a></li>
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#d4af37]">Get In Touch</h4>
            <p className="text-xs text-gray-400">Available for couture commissions, fashion styling, and brand collaborations.</p>
            
            <div className="space-y-2 text-xs">
              <a href={`tel:${designerInfo.phoneRaw}`} className="flex items-center gap-2 text-gray-200 hover:text-[#d4af37] transition-colors">
                <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{designerInfo.phone}</span>
              </a>
              <a href={`mailto:${designerInfo.email}`} className="flex items-center gap-2 text-gray-200 hover:text-[#d4af37] transition-colors">
                <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{designerInfo.email}</span>
              </a>
              <a href="https://instagram.com/maryy_a_artist" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-200 hover:text-[#d4af37] transition-colors">
                <Instagram className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Instagram: {designerInfo.instagram}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Maryam Ajmal. All Rights Reserved. Bachelor of Science in Fashion Design Thesis.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#d4af37]/30 bg-[#0e2619] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#07120c] transition-all font-semibold"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
