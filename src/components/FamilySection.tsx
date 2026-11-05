import React from 'react';
import { weddingData } from '../data/weddingInfo';
import { WeddingSide } from '../types';

interface FamilySectionProps {
  side: WeddingSide;
}

export const FamilySection: React.FC<FamilySectionProps> = ({ side }) => {
  const { groom, bride } = weddingData.couple;
  const isBride = side === 'bride';

  return (
    <section className="py-14 px-4 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-10">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#C83E4D] font-serif font-semibold mb-2">
          Hai Bên Gia Đình
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#8B1E2D] font-normal">
          {isBride ? 'Đại Diện Gia Đình Nhà Gái' : 'Đại Diện Gia Đình Nhà Trai'}
        </h2>
        <div className="w-12 h-[1.5px] bg-[#C83E4D]/50 mx-auto mt-3" />

        <p className="font-serif italic text-xs sm:text-sm text-[#6B5458] mt-4 max-w-lg mx-auto leading-relaxed px-4">
          “Hôn nhân đơm hoa từ tình yêu lứa đôi và kết trái bằng sự gắn bó, đồng lòng vun đắp của hai gia đình.”
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
        
        {/* Nhà Gái */}
        <div className={`p-8 rounded-2xl bg-white border text-center transition-all ${
          isBride 
            ? 'border-[#8B1E2D]/40 shadow-md ring-1 ring-[#C83E4D]/20' 
            : 'border-[#F0D5D8] shadow-sm opacity-90'
        }`}>
          <div className="w-28 h-28 mx-auto rounded-full p-1 border-2 border-[#C83E4D]/40 shadow-sm mb-4">
            <img
              src={bride.avatar}
              alt={bride.name}
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <span className="text-[11px] uppercase tracking-[0.25em] text-[#C83E4D] font-serif font-semibold">
            GIA ĐÌNH NHÀ GÁI
          </span>

          <div className="my-3 space-y-1">
            <p className="text-xs text-[#6B5458] font-serif">Thân Phụ: <strong className="text-[#8B1E2D] font-medium">{bride.parents.father}</strong></p>
            <p className="text-xs text-[#6B5458] font-serif">Thân Mẫu: <strong className="text-[#8B1E2D] font-medium">{bride.parents.mother}</strong></p>
          </div>

          <div className="w-10 h-[1px] bg-[#C83E4D]/30 mx-auto my-3" />

          <p className="text-[11px] uppercase tracking-wider text-[#C83E4D] font-serif font-semibold">Cô Dâu</p>
          <h3 className="font-serif text-2xl text-[#8B1E2D] font-normal mt-0.5">
            {bride.name}
          </h3>
          <p className="text-[11px] text-[#6B5458] font-serif italic mt-1">
            {bride.parents.address}
          </p>
        </div>

        {/* Nhà Trai */}
        <div className={`p-8 rounded-2xl bg-white border text-center transition-all ${
          !isBride 
            ? 'border-[#8B1E2D]/40 shadow-md ring-1 ring-[#C83E4D]/20' 
            : 'border-[#F0D5D8] shadow-sm opacity-90'
        }`}>
          <div className="w-28 h-28 mx-auto rounded-full p-1 border-2 border-[#C83E4D]/40 shadow-sm mb-4">
            <img
              src={groom.avatar}
              alt={groom.name}
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <span className="text-[11px] uppercase tracking-[0.25em] text-[#C83E4D] font-serif font-semibold">
            GIA ĐÌNH NHÀ TRAI
          </span>

          <div className="my-3 space-y-1">
            <p className="text-xs text-[#6B5458] font-serif">Thân Phụ: <strong className="text-[#8B1E2D] font-medium">{groom.parents.father}</strong></p>
            <p className="text-xs text-[#6B5458] font-serif">Thân Mẫu: <strong className="text-[#8B1E2D] font-medium">{groom.parents.mother}</strong></p>
          </div>

          <div className="w-10 h-[1px] bg-[#C83E4D]/30 mx-auto my-3" />

          <p className="text-[11px] uppercase tracking-wider text-[#C83E4D] font-serif font-semibold">Chú Rể</p>
          <h3 className="font-serif text-2xl text-[#8B1E2D] font-normal mt-0.5">
            {groom.name}
          </h3>
          <p className="text-[11px] text-[#6B5458] font-serif italic mt-1">
            {groom.parents.address}
          </p>
        </div>

      </div>
    </section>
  );
};
