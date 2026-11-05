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
    <section className="py-12 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="h-[1px] w-8 bg-vintage-gold/60" />
          <p className="text-xs uppercase tracking-[0.25em] text-vintage-gold font-semibold">
            {isBride ? 'Đại Diện Gia Đình Nhà Gái' : 'Đại Diện Gia Đình Nhà Trai'}
          </p>
          <span className="h-[1px] w-8 bg-vintage-gold/60" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-vintage-deepGreen font-bold">
          {isBride ? 'Gia Đình Nhà Gái' : 'Gia Đình Nhà Trai'}
        </h2>
        <p className="text-xs sm:text-sm text-vintage-textMuted mt-2 italic">
          Trân trọng gửi lời mời và niềm tri ân sâu sắc tới toàn thể quý quan khách
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        
        {/* Host Family Card (First) */}
        {isBride ? (
          <div className="relative p-6 sm:p-8 rounded-2xl bg-white shadow-card-soft border border-vintage-green/50 ring-2 ring-vintage-green/20">
            <div className="absolute -top-3 left-6 px-3 py-0.5 bg-vintage-green text-white text-[11px] font-semibold uppercase tracking-wider rounded-full shadow">
              Đại Diện Hôn Lễ
            </div>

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
                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-vintage-green p-1 shadow-md mb-3 bg-vintage-warmBg">
                  <img
                    src={bride.avatar}
                    alt={bride.name}
                    className="w-full h-full object-cover object-top rounded-full"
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
        ) : (
          <div className="relative p-6 sm:p-8 rounded-2xl bg-white shadow-card-soft border border-vintage-ruby/50 ring-2 ring-vintage-ruby/20">
            <div className="absolute -top-3 left-6 px-3 py-0.5 bg-vintage-ruby text-white text-[11px] font-semibold uppercase tracking-wider rounded-full shadow">
              Đại Diện Hôn Lễ
            </div>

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
                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-vintage-ruby p-1 shadow-md mb-3 bg-vintage-warmBg">
                  <img
                    src={groom.avatar}
                    alt={groom.name}
                    className="w-full h-full object-cover object-top rounded-full"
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
        )}

        {/* Partner Family Card */}
        {isBride ? (
          <div className="relative p-6 sm:p-8 rounded-2xl bg-white shadow-card-soft border border-vintage-gold/30">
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
                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-vintage-gold p-1 shadow-md mb-3 bg-vintage-warmBg">
                  <img
                    src={groom.avatar}
                    alt={groom.name}
                    className="w-full h-full object-cover object-top rounded-full"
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
        ) : (
          <div className="relative p-6 sm:p-8 rounded-2xl bg-white shadow-card-soft border border-vintage-gold/30">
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
                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-vintage-gold p-1 shadow-md mb-3 bg-vintage-warmBg">
                  <img
                    src={bride.avatar}
                    alt={bride.name}
                    className="w-full h-full object-cover object-top rounded-full"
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
        )}

      </div>
    </section>
  );
};
