import React from 'react';
import { weddingData } from '../data/weddingInfo';
import { Heart } from 'lucide-react';
import { WeddingSide } from '../types';

interface FamilySectionProps {
  currentSide: WeddingSide;
}

export const FamilySection: React.FC<FamilySectionProps> = ({ currentSide }) => {
  const { groom, bride } = weddingData.couple;

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="h-[1px] w-8 bg-vintage-gold/60" />
          <p className="text-xs uppercase tracking-[0.25em] text-vintage-gold font-semibold">
            Đại Diện Hai Gia Đình
          </p>
          <span className="h-[1px] w-8 bg-vintage-gold/60" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-vintage-deepGreen font-bold">
          Gia Đình Hai Họ
        </h2>
        <p className="text-xs sm:text-sm text-vintage-textMuted mt-2 italic">
          Trân trọng thông báo tin mừng và gửi lời tri ân đến toàn thể quý quan khách
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        
        {/* Nhà Trai */}
        <div className={`relative p-6 sm:p-8 rounded-2xl bg-white shadow-card-soft border transition-all duration-300 ${
          currentSide === 'groom' || currentSide === 'both' 
            ? 'border-vintage-gold/60 ring-2 ring-vintage-gold/20' 
            : 'border-vintage-gold/20 opacity-90'
        }`}>
          {currentSide === 'groom' && (
            <div className="absolute -top-3 left-6 px-3 py-0.5 bg-vintage-ruby text-white text-[11px] font-semibold uppercase tracking-wider rounded-full shadow">
              Tiệc Mừng Phía Bạn
            </div>
          )}

          <div className="flex flex-col items-center text-center">
            <span className="text-xs uppercase tracking-widest font-semibold text-vintage-gold mb-1">
              NHÀ TRAI
            </span>
            <div className="my-2 space-y-1">
              <p className="text-xs text-vintage-textMuted uppercase">Thân Phụ & Thân Mẫu</p>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-vintage-deepGreen">
                Ông: {groom.parents.father}
              </h3>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-vintage-deepGreen">
                Bà: {groom.parents.mother}
              </h3>
            </div>
            <p className="text-xs text-vintage-textMuted italic mb-4">
              {groom.parents.address}
            </p>

            <div className="w-12 h-[1px] bg-vintage-gold/40 my-3" />

            {/* Groom Profile */}
            <div className="mt-2 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-vintage-gold p-1 shadow-md mb-3">
                <img
                  src="/photos/T_354.jpg"
                  alt={groom.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="text-xs uppercase tracking-wider text-vintage-textMuted font-medium">
                {groom.title}
              </span>
              <h4 className="font-serif text-2xl font-bold text-vintage-deepGreen mt-0.5">
                {groom.name}
              </h4>
            </div>
          </div>
        </div>

        {/* Nhà Gái */}
        <div className={`relative p-6 sm:p-8 rounded-2xl bg-white shadow-card-soft border transition-all duration-300 ${
          currentSide === 'bride' || currentSide === 'both' 
            ? 'border-vintage-gold/60 ring-2 ring-vintage-gold/20' 
            : 'border-vintage-gold/20 opacity-90'
        }`}>
          {currentSide === 'bride' && (
            <div className="absolute -top-3 left-6 px-3 py-0.5 bg-vintage-green text-white text-[11px] font-semibold uppercase tracking-wider rounded-full shadow">
              Tiệc Mừng Phía Bạn
            </div>
          )}

          <div className="flex flex-col items-center text-center">
            <span className="text-xs uppercase tracking-widest font-semibold text-vintage-gold mb-1">
              NHÀ GÁI
            </span>
            <div className="my-2 space-y-1">
              <p className="text-xs text-vintage-textMuted uppercase">Thân Phụ & Thân Mẫu</p>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-vintage-deepGreen">
                Ông: {bride.parents.father}
              </h3>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-vintage-deepGreen">
                Bà: {bride.parents.mother}
              </h3>
            </div>
            <p className="text-xs text-vintage-textMuted italic mb-4">
              {bride.parents.address}
            </p>

            <div className="w-12 h-[1px] bg-vintage-gold/40 my-3" />

            {/* Bride Profile */}
            <div className="mt-2 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-vintage-gold p-1 shadow-md mb-3">
                <img
                  src="/photos/T_138.jpg"
                  alt={bride.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="text-xs uppercase tracking-wider text-vintage-textMuted font-medium">
                {bride.title}
              </span>
              <h4 className="font-serif text-2xl font-bold text-vintage-deepGreen mt-0.5">
                {bride.name}
              </h4>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

