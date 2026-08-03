import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DesignerProfile from './components/DesignerProfile';
import ThesisPaper from './components/ThesisPaper';
import BoardsSection from './components/BoardsSection';
import CollectionShowcase from './components/CollectionShowcase';
import MediaUploader from './components/MediaUploader';
import ImageModal from './components/ImageModal';
import Footer from './components/Footer';

export default function App() {
  const [lightboxData, setLightboxData] = useState({ isOpen: false, src: '', title: '' });

  const handleOpenLightbox = (src, title) => {
    setLightboxData({ isOpen: true, src, title });
  };

  const handleCloseLightbox = () => {
    setLightboxData({ isOpen: false, src: '', title: '' });
  };

  const handleScrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenMediaUpload = () => {
    handleScrollToSection('media-hub');
  };

  const handlePrintPortfolio = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#d4af37', '#1b3b2b', '#8ba892']
    });
    setTimeout(() => {
      window.print();
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#07120c] text-[#e3ece6] font-sans-modern selection:bg-[#1b3b2b] selection:text-[#d4af37]">
      {/* Fixed Navbar */}
      <Navbar
        onOpenMediaUpload={handleOpenMediaUpload}
        onPrintPortfolio={handlePrintPortfolio}
      />

      {/* Main Content Flow */}
      <main>
        {/* Cover & Hero */}
        <Hero
          onOpenMediaUpload={handleOpenMediaUpload}
          onScrollToBoards={() => handleScrollToSection('boards')}
        />

        {/* Designer Profile & CV */}
        <DesignerProfile />

        {/* Thesis Paper Foundations */}
        <ThesisPaper />

        {/* The 6 Portfolio Boards */}
        <BoardsSection onOpenLightbox={handleOpenLightbox} />

        {/* Final 3-Piece Collection */}
        <CollectionShowcase onOpenLightbox={handleOpenLightbox} />

        {/* Thesis Work Videos & Media Upload Hub */}
        <MediaUploader />
      </main>

      {/* Footer */}
      <Footer />

      {/* Fullscreen Lightbox Modal */}
      {lightboxData.isOpen && (
        <ImageModal
          imageSrc={lightboxData.src}
          title={lightboxData.title}
          onClose={handleCloseLightbox}
        />
      )}
    </div>
  );
}
