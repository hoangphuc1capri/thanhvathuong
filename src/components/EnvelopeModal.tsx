import React from 'react';
import { MailOpen, Heart, Sparkles } from 'lucide-react';
import { fireWeddingConfetti } from '../utils/confetti';
import { WeddingSide } from '../types';

interface EnvelopeModalProps {
  guestName?: string;
  salutation?: string;
  side: WeddingSide;
  onOpen: () => void;
}

export const EnvelopeModal: React.FC<EnvelopeModalProps> = ({
  guestName = 'Quý Khách & Người Thương',
  salutation = 'Trân trọng kính mời',
  side,
  onOpen,
}) => {
  const isBride = side === 'bride';

  const handleOpenEnvelope = () => {
    fireWeddingConfetti();
    onOpen();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-vintage-deepGreen/70 backdrop-blur-md overflow-hidden">
      {/* Decorative floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-64 h-64 bg-vintage-gold/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-vintage-ruby/15 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative w-full max-w-lg bg-[#FAF6F0] rounded-2xl shadow-2xl overflow-hidden border-2 border-vintage-gold/50 transform transition-all duration-700 animate-in fade-in zoom-in-95">
        
        {/* Envelope Top Flap Effect */}
        <div className={`h-4 bg-gradient-to-r ${isBride ? 'from-vintage-green via-vintage-gold to-vintage-green' : 'from-vintage-ruby via-vintage-gold to-vintage-ruby'}`} />

        {/* Inner Card Content */}
        <div className="p-8 sm:p-10 text-center relative">
          
          {/* Corner Vintage Ornaments */}
          <div className="absolute top-3 left-3 text-vintage-gold/50 text-xs font-serif">❖ ───</div>
          <div className="absolute top-3 right-3 text-vintage-gold/50 text-xs font-serif">─── ❖</div>
          <div className="absolute bottom-3 left-3 text-vintage-gold/50 text-xs font-serif">❖ ───</div>
          <div className="absolute bottom-3 right-3 text-vintage-gold/50 text-xs font-serif">─── ❖</div>

          {/* Subtitle */}
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[1px] w-8 bg-vintage-gold/60" />
            <p className="text-xs uppercase tracking-[0.25em] text-vintage-gold font-semibold">
              {isBride ? 'Thiệp Vu Quy' : 'Thiệp Thành Hôn'}
            </p>
            <span className="h-[1px] w-8 bg-vintage-gold/60" />
          </div>

          <h3 className="text-sm text-vintage-textMuted tracking-wider mb-2 font-serif italic">
            {isBride ? 'Gia Đình Nhà Gái Kính Mời' : 'Gia Đình Nhà Trai Kính Mời'}
          </h3>

          {/* Groom & Bride Names */}
          <div className="my-4">
            <h1 className="font-serif text-3xl sm:text-4xl text-vintage-deepGreen font-bold tracking-wide">
              Văn Thanh
            </h1>
            <div className="flex items-center justify-center gap-3 my-1">
              <span className="h-[1px] w-12 bg-vintage-gold/40" />
              <span className="text-vintage-ruby font-cursive text-2xl font-normal">&</span>
              <span className="h-[1px] w-12 bg-vintage-gold/40" />
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-vintage-deepGreen font-bold tracking-wide">
              Hoài Thương
            </h1>
          </div>

          <div className="w-16 h-[1px] bg-vintage-gold/50 mx-auto my-5" />

          {/* Personalized Guest Badge */}
          <div className="bg-white/80 border border-vintage-gold/30 rounded-xl p-4 sm:p-5 shadow-sm my-5 backdrop-blur-sm">
            <p className="text-xs tracking-wider uppercase text-vintage-textMuted mb-1 font-medium">
              {salutation}
            </p>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-vintage-ruby">
              {guestName}
            </h2>
            <p className="text-xs text-vintage-textMuted mt-1.5 flex items-center justify-center gap-1">
              <Heart className="w-3.5 h-3.5 text-vintage-ruby fill-vintage-ruby" />
              Đến chung vui cùng gia đình chúng em
            </p>
          </div>

          {/* Interactive Wax Seal Button */}
          <div className="mt-8 flex flex-col items-center">
            <button
              onClick={handleOpenEnvelope}
              className="group relative flex flex-col items-center justify-center focus:outline-none"
            >
              {/* Pulsing Red Wax Seal */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-vintage-ruby via-[#8B1E22] to-vintage-deepRuby border-2 border-vintage-goldLight/60 shadow-xl flex items-center justify-center wax-seal-pulse group-hover:scale-105 transition-transform">
                <span className="text-white text-3xl font-serif select-none drop-shadow">
                  囍
                </span>
              </div>

              {/* Action text */}
              <div className={`mt-4 flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-medium shadow-md transition-colors ${
                isBride ? 'bg-vintage-green hover:bg-vintage-deepGreen' : 'bg-vintage-ruby hover:bg-vintage-deepRuby'
              }`}>
                <MailOpen className="w-4 h-4 text-vintage-gold" />
                <span>Chạm Để Mở Thiệp</span>
                <Sparkles className="w-3.5 h-3.5 text-vintage-gold animate-bounce" />
              </div>
            </button>
            <p className="text-[11px] text-vintage-textMuted mt-2 italic">
              Bật âm thanh để trải nghiệm trọn vẹn
            </p>
          </div>

        </div>

        {/* Envelope Bottom Accent */}
        <div className="py-2.5 bg-vintage-warmBg border-t border-vintage-gold/20 text-center">
          <p className="text-[11px] text-vintage-textMuted tracking-widest uppercase">
            {isBride ? '11h30 Thứ Bảy, 12.12.2026 ✦ Tư Gia Nhà Gái (Lâm Đồng)' : '11h30 Chủ Nhật, 13.12.2026 ✦ Nhà Hàng Hoa Viên Ngọc Bích (Khánh Hòa)'}
          </p>
        </div>

      </div>
    </div>
  );
};
