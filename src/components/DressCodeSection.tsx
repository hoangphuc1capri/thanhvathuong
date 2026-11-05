import React from 'react';
import { weddingData } from '../data/weddingInfo';
import { Sparkles, Shirt } from 'lucide-react';

export const DressCodeSection: React.FC = () => {
  const { dressCode } = weddingData;

  return (
    <section className="py-12 px-4 max-w-3xl mx-auto text-center">
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-card-soft border border-vintage-gold/40 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-vintage-pastelPink/30 rounded-full blur-2xl -z-10" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-vintage-pastelBlue/30 rounded-full blur-2xl -z-10" />

        {/* Section Header */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <Shirt className="w-4 h-4 text-vintage-gold" />
          <p className="text-xs uppercase tracking-[0.25em] text-vintage-gold font-semibold">
            Trang Phục Gợi Ý
          </p>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl text-vintage-deepGreen font-bold mb-2">
          Dress Code: {dressCode.title}
        </h2>

        {/* Highlighted Slogan */}
        <div className="inline-block my-4 px-6 py-2 rounded-full bg-gradient-to-r from-vintage-pastelPink/50 via-vintage-pastelBeige/60 to-vintage-pastelBlue/50 border border-vintage-gold/50 shadow-sm animate-pulse">
          <span className="font-serif text-base sm:text-lg font-bold text-vintage-ruby tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-vintage-gold" />
            {dressCode.slogan}
            <Sparkles className="w-4 h-4 text-vintage-gold" />
          </span>
        </div>

        <p className="text-xs sm:text-sm text-vintage-textMuted max-w-md mx-auto mb-8 leading-relaxed">
          {dressCode.description}
        </p>

        {/* Color Palette Swatches */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto">
          {dressCode.palette.map((color) => (
            <div
              key={color.name}
              className="group flex flex-col items-center p-3 rounded-2xl bg-vintage-warmBg/60 border border-vintage-gold/20 hover:border-vintage-gold transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className="w-14 h-14 rounded-full shadow-md flex items-center justify-center mb-2.5 transition-transform duration-300 group-hover:scale-110"
                style={{
                  backgroundColor: color.hex,
                  border: color.border ? '1px solid rgba(0,0,0,0.12)' : 'none'
                }}
              />
              <span className="font-serif text-sm font-bold text-vintage-deepGreen">
                {color.name}
              </span>
              <span className="text-[11px] text-vintage-textMuted mt-0.5">
                {color.desc}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

