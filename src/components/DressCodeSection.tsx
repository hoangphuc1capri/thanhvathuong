import React from 'react';
import { weddingData } from '../data/weddingInfo';
import { Sparkles, Shirt } from 'lucide-react';

export const DressCodeSection: React.FC = () => {
  const { dressCode } = weddingData;

  return (
    <section className="py-12 px-4 max-w-3xl mx-auto text-center">
      <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-[#F0D5D8] relative overflow-hidden">
        
        {/* Section Header */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <Shirt className="w-4 h-4 text-[#C83E4D]" />
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C83E4D] font-serif font-semibold">
            Trang Phục Gợi Ý
          </p>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl text-[#8B1E2D] font-normal mb-2">
          Dress Code: {dressCode.title}
        </h2>

        {/* Highlighted Slogan */}
        <div className="inline-block my-4 px-6 py-2 rounded-full bg-[#FFF5F3] border border-[#C83E4D]/40 shadow-sm">
          <span className="font-serif text-base sm:text-lg font-semibold text-[#8B1E2D] tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C83E4D]" />
            {dressCode.slogan}
            <Sparkles className="w-4 h-4 text-[#C83E4D]" />
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#6B5458] font-serif max-w-md mx-auto mb-8 leading-relaxed">
          {dressCode.description}
        </p>

        {/* Color Palette Swatches */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto">
          {dressCode.palette.map((color) => (
            <div
              key={color.name}
              className="group flex flex-col items-center p-3.5 rounded-xl bg-[#FFF5F3] border border-[#F0D5D8] hover:border-[#C83E4D] transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className="w-14 h-14 rounded-full shadow-md flex items-center justify-center mb-2.5 transition-transform duration-300 group-hover:scale-110"
                style={{
                  backgroundColor: color.hex,
                  border: color.border ? '1px solid rgba(0,0,0,0.12)' : 'none'
                }}
              />
              <span className="font-serif text-sm font-semibold text-[#8B1E2D]">
                {color.name}
              </span>
              <span className="text-[11px] text-[#6B5458] font-serif mt-0.5">
                {color.desc}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
