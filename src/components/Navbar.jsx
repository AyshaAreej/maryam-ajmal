import React, { useState, useEffect } from 'react';
import { Sparkles, Download, Video, Menu, X, Feather, FileText } from 'lucide-react';
import { designerInfo } from '../data/portfolioData';

export default function Navbar({ onOpenMediaUpload, onPrintPortfolio }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Overview", href: "#hero" },
    { name: "Profile", href: "#profile" },
    { name: "Thesis Paper", href: "#thesis" },
    { name: "Portfolio Boards", href: "#boards" },
    { name: "Final Collection", href: "#collection" },
    { name: "Media & Videos", href: "#media-hub" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 no-print ${
        scrolled
          ? 'bg-[#07120c]/90 backdrop-blur-md border-b border-[#d4af37]/20 py-3 shadow-2xl shadow-black/60'
          : 'bg-gradient-to-b from-[#07120c]/90 via-[#07120c]/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border border-[#d4af37]/40 bg-[#0e2619] flex items-center justify-center text-[#d4af37] group-hover:border-[#d4af37] transition-all shadow-md">
            <Feather className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
          </div>
          <div>
            <span className="font-serif-editorial text-2xl tracking-wider text-white font-medium group-hover:text-[#d4af37] transition-colors">
              MARYAM AJMAL
            </span>
            <span className="block text-[10px] tracking-widest text-[#8ba892] uppercase font-sans-modern">
              BS Fashion Thesis Portfolio
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-widest text-gray-300 hover:text-[#d4af37] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#d4af37] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center space-x-3">
          <button
            onClick={onOpenMediaUpload}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#d4af37]/30 bg-[#0e2619]/60 hover:bg-[#1b3b2b] text-[#d4af37] text-xs font-sans-modern font-medium tracking-wider transition-all hover:border-[#d4af37] shadow-sm"
          >
            <Video className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Upload Work / Videos</span>
          </button>

          <button
            onClick={onPrintPortfolio}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b38f2a] text-[#07120c] font-sans-modern font-semibold text-xs tracking-wider hover:brightness-110 transition-all shadow-lg shadow-[#d4af37]/20"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Portfolio</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center space-x-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border border-[#d4af37]/20 text-[#d4af37] hover:bg-[#1b3b2b]/50"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#07120c]/95 border-b border-[#d4af37]/20 px-4 pt-3 pb-6 space-y-3 backdrop-blur-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm text-gray-200 hover:text-[#d4af37] hover:bg-[#0e2619]/60 rounded-md transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenMediaUpload();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#d4af37]/40 bg-[#0e2619] text-[#d4af37] text-xs font-semibold"
            >
              <Video className="w-4 h-4" />
              Upload Work Videos & Photos
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onPrintPortfolio();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#d4af37] text-[#07120c] text-xs font-bold"
            >
              <Download className="w-4 h-4" />
              Export Portfolio PDF
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
