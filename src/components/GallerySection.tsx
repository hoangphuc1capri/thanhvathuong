import React, { useState } from 'react';
import { weddingData } from '../data/weddingInfo';
import { Camera, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const { gallery } = weddingData;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % gallery.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + gallery.length) % gallery.length);
    }
  };

  return (
    <section className="py-14 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Camera className="w-4 h-4 text-vintage-gold" />
          <p className="text-xs uppercase tracking-[0.25em] text-vintage-gold font-semibold">
            Album Kỷ Niệm
          </p>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-vintage-deepGreen font-bold">
          Khoảnh Khắc Tình Yêu
        </h2>
        <p className="text-xs sm:text-sm text-vintage-textMuted mt-2 italic max-w-md mx-auto">
          Từng khoảnh khắc đong đầy nụ cười, ánh mắt và lời hẹn thề trọn đời bên nhau
        </p>
      </div>

      {/* Gallery Masonry-style Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {gallery.map((item, idx) => (
          <div
            key={idx}
            onClick={() => openLightbox(idx)}
            className={`group relative overflow-hidden rounded-2xl shadow-sm border border-vintage-gold/30 bg-white cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
              idx % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''
            }`}
          >
            <div className="aspect-[3/4] w-full h-full overflow-hidden bg-vintage-warmBg">
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-vintage-deepGreen/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
              <span className="text-[10px] uppercase tracking-wider text-vintage-goldLight font-medium">
                {item.tag}
              </span>
              <p className="font-serif text-sm font-semibold mt-0.5 line-clamp-1">
                {item.title}
              </p>
              <div className="mt-2 inline-flex items-center gap-1 text-[11px] text-white/90">
                <Eye className="w-3.5 h-3.5" />
                <span>Xem ảnh to</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 select-none animate-in fade-in duration-200"
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          <button
            onClick={prevImage}
            className="absolute left-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Current Image */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[85vh] flex flex-col items-center"
          >
            <img
              src={gallery[selectedIndex].src}
              alt={gallery[selectedIndex].title}
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border border-white/10"
            />
            <div className="mt-4 text-center text-white">
              <span className="text-xs uppercase tracking-widest text-vintage-goldLight">
                {gallery[selectedIndex].tag} ({selectedIndex + 1}/{gallery.length})
              </span>
              <h4 className="font-serif text-lg font-semibold mt-1">
                {gallery[selectedIndex].title}
              </h4>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={nextImage}
            className="absolute right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};

