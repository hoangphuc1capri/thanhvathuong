import React, { useState } from 'react';
import { weddingData } from '../data/weddingInfo';
import { X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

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
    <section className="py-16 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#596B4F] font-serif font-semibold mb-2">
          Khoảnh Khắc Kỷ Niệm
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#873442] font-normal">
          Album Ảnh Cưới
        </h2>
        <div className="w-12 h-[1.5px] bg-[#596B4F]/50 mx-auto mt-3" />

        <p className="font-serif italic text-xs sm:text-sm text-[#332D2A]/80 mt-4 max-w-lg mx-auto leading-relaxed px-4">
          “Từng khoảnh khắc ghi dấu một chặng đường chúng mình đã cùng bước qua, để mai này khi nhìn lại, vẫn vẹn nguyên nụ cười rạng rỡ ngày ta chọn nhau.”
        </p>
      </div>

      {/* Editorial Grid: Giữ ảnh gốc tự nhiên, không phủ bộ lọc màu */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
        {gallery.map((item, idx) => (
          <div
            key={idx}
            onClick={() => openLightbox(idx)}
            className="group relative overflow-hidden rounded-xl bg-[#FFFDF8] p-2 shadow-sm border border-[#E9DCD2] cursor-pointer transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
          >
            <div className="aspect-[3/4] w-full h-full overflow-hidden rounded-lg bg-[#E9DCD2]/30">
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Subtle overlay only on hover */}
            <div className="absolute inset-0 bg-[#596B4F]/70 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
              <span className="text-[10px] uppercase tracking-widest text-[#E9DCD2] font-serif font-semibold">
                {item.tag}
              </span>
              <p className="font-serif text-sm mt-0.5 font-medium">
                {item.title}
              </p>
              <div className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#FFFDF8]">
                <Eye className="w-3.5 h-3.5 text-[#E9DCD2]" />
                <span>Xem ảnh lớn</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#332D2A]/90 backdrop-blur-md flex items-center justify-center p-4 select-none animate-in fade-in duration-200"
        >
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[85vh] flex flex-col items-center"
          >
            <img
              src={gallery[selectedIndex].src}
              alt={gallery[selectedIndex].title}
              className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
            />
            <div className="mt-4 text-center text-white">
              <span className="text-xs uppercase tracking-widest text-[#E9DCD2] font-serif">
                {gallery[selectedIndex].tag} ({selectedIndex + 1}/{gallery.length})
              </span>
              <h4 className="font-serif text-lg font-normal mt-1">
                {gallery[selectedIndex].title}
              </h4>
            </div>
          </div>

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
