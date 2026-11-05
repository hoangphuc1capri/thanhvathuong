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
      {/* Section Header: Nền trắng kem, tiêu đề đỏ trầm Burgundy (#873442) */}
      <div className="text-center mb-10">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#596B4F] font-serif font-semibold mb-2">
          Hai Bên Gia Đình
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#873442] font-normal">
          {isBride ? 'Đại Diện Gia Đình Nhà Gái' : 'Đại Diện Gia Đình Nhà Trai'}
        </h2>
        <div className="w-12 h-[1.5px] bg-[#596B4F]/50 mx-auto mt-3" />

        <p className="font-serif italic text-xs sm:text-sm text-[#332D2A]/80 mt-4 max-w-lg mx-auto leading-relaxed px-4">
          “Hôn nhân đơm hoa từ tình yêu lứa đôi và kết trái bằng sự gắn bó, đồng lòng vun đắp của hai gia đình.”
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
        
        {/* Nhà Gái: Nền trắng kem, viền xanh rêu/champagne */}
        <div className={`p-8 rounded-2xl bg-[#FFFDF8] border text-center transition-all ${
          isBride 
            ? 'border-[#873442] shadow-md ring-1 ring-[#596B4F]/20' 
            : 'border-[#E9DCD2] shadow-sm opacity-90'
        }`}>
          <div className="w-28 h-28 mx-auto rounded-full p-1 border-2 border-[#596B4F]/50 shadow-sm mb-4">
            <img
              src={bride.avatar}
              alt={bride.name}
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <span className="text-[11px] uppercase tracking-[0.25em] text-[#596B4F] font-serif font-semibold">
            GIA ĐÌNH NHÀ GÁI
          </span>

          <div className="my-3 space-y-1">
            <p className="text-xs text-[#332D2A]/70 font-serif">Thân Phụ: <strong className="text-[#332D2A] font-medium">{bride.parents.father}</strong></p>
            <p className="text-xs text-[#332D2A]/70 font-serif">Thân Mẫu: <strong className="text-[#332D2A] font-medium">{bride.parents.mother}</strong></p>
          </div>

          <div className="w-10 h-[1px] bg-[#A7AD91]/40 mx-auto my-3" />

          <p className="text-[11px] uppercase tracking-wider text-[#596B4F] font-serif font-semibold">Cô Dâu</p>
          <h3 className="font-serif text-2xl text-[#873442] font-normal mt-0.5">
            {bride.name}
          </h3>
          <p className="text-[11px] text-[#332D2A]/70 font-serif italic mt-1">
            {bride.parents.address}
          </p>
        </div>

        {/* Nhà Trai */}
        <div className={`p-8 rounded-2xl bg-[#FFFDF8] border text-center transition-all ${
          !isBride 
            ? 'border-[#873442] shadow-md ring-1 ring-[#596B4F]/20' 
            : 'border-[#E9DCD2] shadow-sm opacity-90'
        }`}>
          <div className="w-28 h-28 mx-auto rounded-full p-1 border-2 border-[#596B4F]/50 shadow-sm mb-4">
            <img
              src={groom.avatar}
              alt={groom.name}
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <span className="text-[11px] uppercase tracking-[0.25em] text-[#596B4F] font-serif font-semibold">
            GIA ĐÌNH NHÀ TRAI
          </span>

          <div className="my-3 space-y-1">
            <p className="text-xs text-[#332D2A]/70 font-serif">Thân Phụ: <strong className="text-[#332D2A] font-medium">{groom.parents.father}</strong></p>
            <p className="text-xs text-[#332D2A]/70 font-serif">Thân Mẫu: <strong className="text-[#332D2A] font-medium">{groom.parents.mother}</strong></p>
          </div>

          <div className="w-10 h-[1px] bg-[#A7AD91]/40 mx-auto my-3" />

          <p className="text-[11px] uppercase tracking-wider text-[#596B4F] font-serif font-semibold">Chú Rể</p>
          <h3 className="font-serif text-2xl text-[#873442] font-normal mt-0.5">
            {groom.name}
          </h3>
          <p className="text-[11px] text-[#332D2A]/70 font-serif italic mt-1">
            {groom.parents.address}
          </p>
        </div>

      </div>
    </section>
  );
};
