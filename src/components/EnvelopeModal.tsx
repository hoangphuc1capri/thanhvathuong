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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#332D2A]/75 backdrop-blur-md overflow-hidden animate-in fade-in duration-300">
      
      {/* Decorative floating aura */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-[#596B4F]/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#873442]/15 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative w-full max-w-lg bg-[#FFFDF8] rounded-2xl shadow-2xl overflow-hidden border border-[#A7AD91]/50 transform transition-all duration-700">
        
        {/* Envelope Top Flap Accent - Xanh Rêu (#596B4F) */}
        <div className="h-3.5 bg-gradient-to-r from-[#3F4F37] via-[#596B4F] to-[#A7AD91]" />

        {/* Inner Card Content */}
        <div className="p-8 sm:p-10 text-center relative">
          
          {/* Corner Vintage Ornaments */}
          <div className="absolute top-3 left-3 text-[#A7AD91] text-xs font-serif select-none">❖ ──</div>
          <div className="absolute top-3 right-3 text-[#A7AD91] text-xs font-serif select-none">── ❖</div>
          <div className="absolute bottom-3 left-3 text-[#A7AD91] text-xs font-serif select-none">❖ ──</div>
          <div className="absolute bottom-3 right-3 text-[#A7AD91] text-xs font-serif select-none">── ❖</div>

          {/* Subtitle */}
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[1px] w-8 bg-[#A7AD91]/60" />
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#596B4F] font-serif font-semibold">
              {isBride ? 'Thiệp Mời Vu Quy' : 'Thiệp Mời Thành Hôn'}
            </p>
            <span className="h-[1px] w-8 bg-[#A7AD91]/60" />
          </div>

          <h3 className="text-xs text-[#332D2A]/70 tracking-wider mb-2 font-serif italic">
            {isBride ? 'Gia Đình Nhà Gái Trân Trọng Kính Mời' : 'Gia Đình Nhà Trai Trân Trọng Kính Mời'}
          </h3>

          {/* Groom & Bride Names - Burgundy (#873442) */}
          <div className="my-3">
            <h1 className="font-serif text-3xl sm:text-4xl text-[#873442] font-normal tracking-wide uppercase">
              Võ Văn Thanh
            </h1>
            <div className="flex items-center justify-center gap-3 my-1">
              <span className="h-[1px] w-12 bg-[#A7AD91]/40" />
              <span className="text-[#596B4F] font-cursive text-2xl font-normal">&</span>
              <span className="h-[1px] w-12 bg-[#A7AD91]/40" />
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#873442] font-normal tracking-wide uppercase">
              Phùng Thị Hoài Thương
            </h1>
          </div>

          <div className="w-16 h-[1px] bg-[#A7AD91]/40 mx-auto my-4" />

          {/* Personalized Guest Badge - Nền Be champagne (#E9DCD2) */}
          <div className="bg-[#E9DCD2]/70 border border-[#A7AD91]/40 rounded-xl p-4 sm:p-5 shadow-sm my-4">
            <p className="text-[11px] tracking-widest uppercase text-[#596B4F] mb-1 font-serif font-semibold">
              {salutation}
            </p>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#873442]">
              {guestName}
            </h2>
            <p className="text-xs text-[#332D2A]/80 font-serif italic mt-1.5 flex items-center justify-center gap-1">
              <Heart className="w-3.5 h-3.5 text-[#873442] fill-[#873442]" />
              Đến chung vui cùng gia đình chúng em
            </p>
          </div>

          {/* Wax Seal Button - Burgundy (#873442) */}
          <div className="mt-6 flex flex-col items-center">
            <button
              onClick={handleOpenEnvelope}
              className="group relative flex flex-col items-center justify-center focus:outline-none"
            >
              {/* Pulsing Burgundy Wax Seal */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#873442] via-[#682430] to-[#501A24] border-2 border-[#E9DCD2] shadow-xl flex items-center justify-center wax-seal-pulse group-hover:scale-105 transition-transform">
                <span className="text-white text-3xl font-serif select-none drop-shadow">
                  囍
                </span>
              </div>

              {/* Action pill - Xanh Rêu (#596B4F) */}
              <div className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#596B4F] hover:bg-[#3F4F37] text-white text-xs font-serif uppercase tracking-widest font-semibold shadow-md transition-colors">
                <MailOpen className="w-4 h-4 text-[#E9DCD2]" />
                <span>Chạm Để Mở Thiệp</span>
                <Sparkles className="w-3.5 h-3.5 text-[#E9DCD2] animate-bounce" />
              </div>
            </button>
            <p className="text-[11px] text-[#332D2A]/60 font-serif mt-2.5 italic">
              Nhạc cưới sẽ tự động phát khi mở thiệp
            </p>
          </div>

        </div>

        {/* Envelope Bottom Accent */}
        <div className="py-2.5 bg-[#E9DCD2]/50 border-t border-[#A7AD91]/30 text-center">
          <p className="text-[11px] text-[#596B4F] font-serif tracking-widest uppercase font-medium">
            {isBride ? '11h30 Thứ Bảy, 12.12.2026 ✦ Tư Gia Nhà Gái (Lâm Đồng)' : '11h30 Chủ Nhật, 13.12.2026 ✦ Nhà Hàng Hoa Viên Ngọc Bích (Khánh Hòa)'}
          </p>
        </div>

      </div>
    </div>
  );
};
