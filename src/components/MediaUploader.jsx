import React, { useState, useRef, useEffect } from 'react';
import { Upload, Video, Image as ImageIcon, Play, Pause, Trash2, Plus, Film, CheckCircle, Sparkles, Volume2, VolumeX, Eye } from 'lucide-react';

export default function MediaUploader() {
  const initialMedia = [
    {
      id: 'thesis-vid-1',
      name: 'Thesis Outfit 01: Construction & Fabric Draping',
      type: 'video',
      url: '/assets/thesis_video_1.mp4',
      caption: 'Real thesis studio footage showcasing garment construction, balloon sleeve draping, and stitching precision by Maryam Ajmal.'
    },
    {
      id: 'thesis-vid-2',
      name: 'Thesis Outfit 02: Fashion Exhibition & Runway Showcase',
      type: 'video',
      url: '/assets/thesis_video_2.mp4',
      caption: 'Live thesis display and runway presentation of the Forest Inspired Fashion Collection at IUB College of Art & Design.'
    },
    {
      id: 'thesis-vid-3',
      name: 'Thesis Outfit 03: Tactile Surface Texture & Embellishment',
      type: 'video',
      url: '/assets/thesis_video_3.mp4',
      caption: 'Detailed close-up video of 3D bark pleating, leaf vine embroidery, and tiered flare pant movement.'
    },
    {
      id: 'thesis-img-1',
      name: 'Official Fashion Collection Plates & Sketches',
      type: 'image',
      url: '/assets/illustrations.png',
      caption: 'Original hand rendering of Look 01 (Sunlight Canopy Gown), Look 02 (Forest Monarch Gown), and Look 03 (Moss Co-Ord Set).'
    }
  ];

  const [mediaList, setMediaList] = useState(() => {
    const saved = localStorage.getItem('maryam_portfolio_media_v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) return parsed;
      } catch (e) {
        // fallback
      }
    }
    return initialMedia;
  });

  const [activeMedia, setActiveMedia] = useState(initialMedia[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (mediaList.length > 0 && !activeMedia) {
      setActiveMedia(mediaList[0]);
    }
  }, [mediaList, activeMedia]);

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const newItems = files.map((file, idx) => {
      const isVideo = file.type.startsWith('video/');
      const url = URL.createObjectURL(file);
      return {
        id: `custom-${Date.now()}-${idx}`,
        name: file.name,
        type: isVideo ? 'video' : 'image',
        url: url,
        caption: `Uploaded thesis file: ${file.name}`
      };
    });

    const updated = [...newItems, ...mediaList];
    setMediaList(updated);
    setActiveMedia(newItems[0]);

    try {
      const lightweight = updated.map(item => ({
        id: item.id,
        name: item.name,
        type: item.type,
        caption: item.caption,
        url: item.url.startsWith('blob:') ? item.url : item.url
      }));
      localStorage.setItem('maryam_portfolio_media_v2', JSON.stringify(lightweight.slice(0, 15)));
    } catch (e) {
      console.warn('LocalStorage save warning:', e);
    }
  };

  const handleDeleteMedia = (id, e) => {
    e.stopPropagation();
    const updated = mediaList.filter(item => item.id !== id);
    setMediaList(updated);
    if (activeMedia?.id === id) {
      setActiveMedia(updated[0] || null);
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section id="media-hub" className="py-20 bg-[#07120c] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#d4af37] font-semibold mb-3">
            <Film className="w-4 h-4 text-[#d4af37]" />
            <span>Actual Thesis Construction & Runway Footage</span>
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-6xl font-bold text-white tracking-tight">
            THESIS WORK VIDEOS & MEDIA GALLERY
          </h2>
          <p className="text-sm text-[#8ba892] mt-2 font-serif-editorial italic text-lg">
            Live video recordings of Maryam Ajmal's garment stitching, draping & thesis exhibition walk
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-4" />
        </div>

        {/* Upload Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0e2619]/90 border border-[#d4af37]/30 mb-8 backdrop-blur-md shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#1b3b2b] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">Maryam's Thesis Video Collection</h3>
              <p className="text-xs text-gray-300">Featuring 3 actual thesis work videos. You can also upload more videos/photos below!</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="video/*,image/*"
              multiple
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b38f2a] text-[#07120c] font-sans-modern font-bold text-xs tracking-wider uppercase hover:brightness-110 transition-all flex items-center gap-2 shadow-lg shadow-[#d4af37]/20"
            >
              <Plus className="w-4 h-4" />
              <span>Add More Videos / Photos</span>
            </button>
          </div>
        </div>

        {/* Main Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Video & Media Player */}
          <div className="lg:col-span-8 glass-panel p-4 sm:p-6 rounded-2xl border border-[#d4af37]/30 shadow-2xl">
            {activeMedia ? (
              <div className="space-y-4">
                <div className="relative rounded-xl overflow-hidden bg-black aspect-video border-2 border-[#d4af37]/30 flex items-center justify-center group shadow-2xl">
                  {activeMedia.type === 'video' ? (
                    <video
                      ref={videoRef}
                      src={activeMedia.url}
                      controls
                      autoPlay
                      muted={isMuted}
                      loop
                      playsInline
                      className="w-full h-full object-contain"
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                    />
                  ) : (
                    <img
                      src={activeMedia.url}
                      alt={activeMedia.name}
                      className="w-full h-full object-contain max-h-[480px]"
                    />
                  )}
                </div>

                {/* Video Info Bar */}
                <div className="p-3 bg-[#0e2619]/60 rounded-xl border border-[#d4af37]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-[#1b3b2b] text-[#d4af37] border border-[#d4af37]/30">
                        {activeMedia.type}
                      </span>
                      <h3 className="font-serif-editorial text-xl font-bold text-white">
                        {activeMedia.name}
                      </h3>
                    </div>
                    <p className="text-xs text-gray-300 mt-1 font-sans-modern">
                      {activeMedia.caption}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center text-gray-400">
                <Film className="w-12 h-12 text-[#d4af37] mx-auto mb-3 opacity-60" />
                <p className="text-sm">Select a video from the playlist to watch!</p>
              </div>
            )}
          </div>

          {/* Playlist & Video Cards */}
          <div className="lg:col-span-4 glass-panel p-4 sm:p-6 rounded-2xl border border-[#d4af37]/30 shadow-2xl flex flex-col h-full">
            <h3 className="text-sm uppercase tracking-wider font-semibold text-[#d4af37] mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Thesis Media Playlist ({mediaList.length})
              </span>
            </h3>

            <div className="space-y-3 flex-1 overflow-y-auto max-h-[520px] pr-1">
              {mediaList.map((item, idx) => {
                const isSelected = activeMedia?.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveMedia(item)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center gap-3.5 ${
                      isSelected
                        ? 'bg-[#1b3b2b] border-[#d4af37] text-white shadow-lg ring-1 ring-[#d4af37]'
                        : 'bg-[#0e2619]/60 border-[#d4af37]/15 text-gray-300 hover:bg-[#1b3b2b]/60 hover:border-[#d4af37]/40'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-lg bg-black border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] flex-shrink-0 relative overflow-hidden group">
                      {item.type === 'video' ? (
                        <>
                          <Video className="w-6 h-6 text-[#d4af37]" />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <Play className="w-4 h-4 text-white fill-white" />
                          </div>
                        </>
                      ) : (
                        <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[10px] font-mono text-[#d4af37] font-bold">0{idx + 1}</span>
                        <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.2 rounded bg-black/40 text-gray-300">
                          {item.type}
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold truncate text-white">{item.name}</h4>
                      <p className="text-[10px] text-[#8ba892] truncate">{item.caption}</p>
                    </div>

                    {item.id.startsWith('custom-') && (
                      <button
                        onClick={(e) => handleDeleteMedia(item.id, e)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-black/40 transition-colors"
                        title="Delete media"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
