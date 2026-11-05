import React, { useState } from 'react';
import { MailOpen, Heart, Sparkles, ChevronRight } from 'lucide-react';
import { fireWeddingConfetti } from '../utils/confetti';
import { WeddingSide } from '../types';

interface EnvelopeModalProps {
  guestName?: string;
  salutation?: string;
  side: WeddingSide;
  onOpen: () => void;
  onStartOpen?: () => void;
}

export const EnvelopeModal: React.FC<EnvelopeModalProps> = ({
  guestName = 'Quý Khách & Người Thương',
  salutation = 'Trân trọng kính mời',
  side,
  onOpen,
  onStartOpen,
}) => {
  const isBride = side === 'bride';
  const [isOpen, setIsOpen] = useState(false);
  const [isCardUp, setIsCardUp] = useState(false);
  const [isReadyToEnter, setIsReadyToEnter] = useState(false);

  const handleTriggerOpen = () => {
    if (isOpen) {
      handleFinalEnter();
      return;
    }

    // 1. Play music immediately on user gesture
    if (onStartOpen) {
      onStartOpen();
    }

    // 2. Explode wedding confetti
    fireWeddingConfetti();

    // 3. Begin flap unfolding
    setIsOpen(true);

    // 4. Slide letter card up out of the envelope pocket
    setTimeout(() => {
      setIsCardUp(true);
    }, 450);

    // 5. Show entry button & allow easy navigation
    setTimeout(() => {
      setIsReadyToEnter(true);
    }, 1100);
  };

  const handleFinalEnter = () => {
    fireWeddingConfetti();
    onOpen();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#231E1B]/85 backdrop-blur-md overflow-hidden animate-in fade-in duration-300">
      
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 left-1/4 w-96 h-96 bg-[#596B4F]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 right-1/4 w-96 h-96 bg-[#873442]/20 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative flex flex-col items-center max-w-lg w-full">
        
        {/* Helper Top Guide */}
        <div className={`mb-4 sm:mb-6 text-center transition-opacity duration-500 ${isCardUp ? 'opacity-0' : 'opacity-100'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFDF8]/15 border border-[#E9DCD2]/30 text-[#FFFDF8] text-xs font-serif tracking-widest uppercase backdrop-blur-sm shadow-sm">
            <span>🌿</span>
            <span>Thiệp Mời Cưới Đặc Biệt</span>
            <span>🌿</span>
          </div>
          <p className="text-[#E9DCD2]/80 text-xs sm:text-sm font-serif mt-2 italic">
            Chạm vào con dấu sáp để mở phong bì thiệp
          </p>
        </div>

        {/* 3D Envelope Scene */}
        <div className="relative perspective-1000 w-full max-w-[340px] sm:max-w-[440px] h-[230px] sm:h-[280px]">
          
          {/* Main Envelope Box */}
          <div className={`relative w-full h-full preserve-3d transition-transform duration-700 ${!isOpen ? 'envelope-float' : ''}`}>
            
            {/* 1. Envelope Back Wall (Interior) */}
            <div className="absolute inset-0 bg-[#E5DCD2] rounded-b-2xl border border-[#A7AD91]/50 shadow-2xl overflow-hidden z-0">
              {/* Subtle vintage botanical wallpaper pattern inside */}
              <div 
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage: `radial-gradient(#596B4F 1px, transparent 1px), radial-gradient(#873442 1px, transparent 1px)`,
                  backgroundSize: '16px 16px',
                  backgroundPosition: '0 0, 8px 8px'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#2A2420]/20 to-transparent" />
            </div>

            {/* 2. The Invitation Letter Card (Inside pocket, slides up when open) */}
            <div
              onClick={handleTriggerOpen}
              className={`absolute left-[4%] right-[4%] bg-[#FFFDF8] rounded-xl sm:rounded-2xl border-2 border-[#A7AD91]/60 p-4 sm:p-6 shadow-2xl transition-all duration-1000 ease-out cursor-pointer ${
                isCardUp
                  ? 'top-[-115px] sm:top-[-150px] z-30 scale-100 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]'
                  : 'top-3 bottom-3 z-10 scale-95 opacity-90'
              }`}
            >
              {/* Card Corner Ornaments */}
              <div className="absolute top-2 left-2 text-[#A7AD91] text-[10px] font-serif select-none">❖ ──</div>
              <div className="absolute top-2 right-2 text-[#A7AD91] text-[10px] font-serif select-none">── ❖</div>
              <div className="absolute bottom-2 left-2 text-[#A7AD91] text-[10px] font-serif select-none">❖ ──</div>
              <div className="absolute bottom-2 right-2 text-[#A7AD91] text-[10px] font-serif select-none">── ❖</div>

              {/* Card Content */}
              <div className="text-center flex flex-col justify-between h-full py-1">
                <div>
                  {/* Monogram Seal */}
                  <div className="w-7 h-7 sm:w-8 sm:h-8 mx-auto rounded-full border border-[#873442]/40 flex items-center justify-center bg-[#FFFDF8] mb-1">
                    <span className="text-[#873442] font-serif text-sm">囍</span>
                  </div>

                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#596B4F] font-serif font-semibold">
                    {isBride ? 'Thiệp Mời Vu Quy' : 'Thiệp Mời Thành Hôn'}
                  </p>
                  
                  <p className="text-[10px] text-[#332D2A]/60 font-serif italic mt-0.5">
                    {isBride ? 'Gia Đình Nhà Gái Kính Mời' : 'Gia Đình Nhà Trai Kính Mời'}
                  </p>

                  {/* Couple Names */}
                  <div className="my-1.5 sm:my-2">
                    {isBride ? (
                      <>
                        <h2 className="font-serif text-lg sm:text-2xl text-[#873442] font-bold tracking-wide uppercase">
                          Phùng Thị Hoài Thương
                        </h2>
                        <span className="text-[#596B4F] font-cursive text-base sm:text-lg">&</span>
                        <h2 className="font-serif text-lg sm:text-2xl text-[#873442] font-bold tracking-wide uppercase">
                          Võ Văn Thanh
                        </h2>
                      </>
                    ) : (
                      <>
                        <h2 className="font-serif text-lg sm:text-2xl text-[#873442] font-bold tracking-wide uppercase">
                          Võ Văn Thanh
                        </h2>
                        <span className="text-[#596B4F] font-cursive text-base sm:text-lg">&</span>
                        <h2 className="font-serif text-lg sm:text-2xl text-[#873442] font-bold tracking-wide uppercase">
                          Phùng Thị Hoài Thương
                        </h2>
                      </>
                    )}
                  </div>
                </div>

                {/* Personalized Guest Badge */}
                <div className="bg-[#E9DCD2]/60 rounded-lg p-2 sm:p-2.5 border border-[#A7AD91]/40 my-1">
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#596B4F] font-serif font-semibold">
                    {salutation}
                  </p>
                  <p className="font-serif font-bold text-sm sm:text-base text-[#873442] line-clamp-1">
                    {guestName}
                  </p>
                </div>

                {/* Event Time & Venue */}
                <div className="pt-1">
                  <p className="text-[10px] sm:text-[11px] font-serif font-semibold text-[#332D2A] uppercase tracking-wider">
                    {isBride ? '11:30 • Thứ Bảy, 12 Tháng 12 Năm 2026' : '11:30 • Chủ Nhật, 13 Tháng 12 Năm 2026'}
                  </p>
                  <p className="text-[9px] sm:text-[10px] font-serif italic text-[#596B4F] mt-0.5">
                    {isBride ? '✦ Tư Gia Nhà Gái — Tà Hine, Lâm Đồng ✦' : '✦ Nhà Hàng Hoa Viên Ngọc Bích — Khánh Hòa ✦'}
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Envelope Pocket: Left, Right & Bottom Flaps (SVG Geometry) */}
            <div className="absolute inset-0 pointer-events-none z-20">
              <svg 
                viewBox="0 0 440 280" 
                className="w-full h-full drop-shadow-md"
                preserveAspectRatio="none"
              >
                <defs>
                  {/* Gradients for natural paper fold shading */}
                  <linearGradient id="leftFlapGrad" x1="0%" y1="0%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#EDE5DC" />
                    <stop offset="100%" stopColor="#E2D8CC" />
                  </linearGradient>
                  <linearGradient id="rightFlapGrad" x1="100%" y1="0%" x2="0%" y2="50%">
                    <stop offset="0%" stopColor="#E9E1D7" />
                    <stop offset="100%" stopColor="#DFD4C7" />
                  </linearGradient>
                  <linearGradient id="bottomFlapGrad" x1="50%" y1="100%" x2="50%" y2="0%">
                    <stop offset="0%" stopColor="#F5EDE4" />
                    <stop offset="100%" stopColor="#E8DECFA0" />
                  </linearGradient>
                </defs>

                {/* Left Side Fold */}
                <path d="M 0,0 L 220,150 L 0,280 Z" fill="url(#leftFlapGrad)" stroke="#C8BFB3" strokeWidth="0.5" />

                {/* Right Side Fold */}
                <path d="M 440,0 L 220,150 L 440,280 Z" fill="url(#rightFlapGrad)" stroke="#C8BFB3" strokeWidth="0.5" />

                {/* Bottom Up Fold */}
                <path 
                  d="M 0,280 L 220,125 L 440,280 Z" 
                  fill="url(#bottomFlapGrad)" 
                  stroke="#C2B8AC" 
                  strokeWidth="0.75"
                />

                {/* Gold/Olive hairline contour at bottom */}
                <path d="M 0,280 L 220,125 L 440,280" fill="none" stroke="#A7AD91" strokeWidth="1" strokeOpacity="0.4" />
              </svg>
            </div>

            {/* 4. Top Flap with 3D Flip Open (SVG Triangle with Wax Seal) */}
            <div
              className={`absolute top-0 left-0 right-0 h-[60%] transition-transform duration-700 ease-in-out preserve-3d cursor-pointer ${
                isOpen 
                  ? '-rotate-x-180 z-0 pointer-events-none' 
                  : 'rotate-x-0 z-40'
              }`}
              style={{ transformOrigin: 'top' }}
              onClick={handleTriggerOpen}
            >
              <svg 
                viewBox="0 0 440 170" 
                className="w-full h-full drop-shadow-lg"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="topFlapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#F2EAE1" />
                    <stop offset="100%" stopColor="#DFD5C8" />
                  </linearGradient>
                </defs>
                {/* Triangular top flap pointing downwards */}
                <path 
                  d="M 0,0 L 220,165 L 440,0 Z" 
                  fill="url(#topFlapGrad)" 
                  stroke="#BAAF9F" 
                  strokeWidth="0.75" 
                />
                {/* Elegant inner hairline border */}
                <path 
                  d="M 16,3 L 220,155 L 424,3" 
                  fill="none" 
                  stroke="#873442" 
                  strokeWidth="0.75" 
                  strokeOpacity="0.3" 
                  strokeDasharray="4 2"
                />
              </svg>

              {/* Burgundy Wax Seal - Fixed at the vertex of the flap */}
              <div 
                className={`absolute left-1/2 -translate-x-1/2 -bottom-6 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#873442] via-[#6B2431] to-[#4A151F] border-2 border-[#E9DCD2] shadow-2xl flex items-center justify-center transition-transform ${
                  !isOpen ? 'wax-seal-pulse hover:scale-105' : 'opacity-0 scale-75'
                }`}
              >
                {/* 3D Wax Rim & Golden Emboss */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-[#FFFDF8]/30 flex items-center justify-center">
                  <span className="text-[#FFFDF8] font-serif text-2xl sm:text-3xl select-none drop-shadow">
                    囍
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Action Controls / Enter Website Button */}
        <div className="mt-8 sm:mt-12 flex flex-col items-center gap-3 w-full">
          {!isOpen ? (
            <button
              onClick={handleTriggerOpen}
              className="group flex items-center gap-2.5 px-6 sm:px-8 py-3 rounded-full bg-gradient-to-r from-[#596B4F] to-[#3F4F37] hover:from-[#4D5E44] hover:to-[#33422C] text-[#FFFDF8] text-xs sm:text-sm font-serif uppercase tracking-widest font-semibold shadow-xl border border-[#A7AD91]/50 transition-all transform hover:scale-105 active:scale-95"
            >
              <MailOpen className="w-4 h-4 text-[#E9DCD2]" />
              <span>Chạm Để Mở Thiệp</span>
              <Sparkles className="w-4 h-4 text-[#E9DCD2] animate-bounce" />
            </button>
          ) : (
            <button
              onClick={handleFinalEnter}
              className={`flex items-center gap-2.5 px-8 sm:px-10 py-3.5 rounded-full bg-gradient-to-r from-[#873442] to-[#682430] hover:from-[#762C39] hover:to-[#571B25] text-white text-xs sm:text-sm font-serif uppercase tracking-widest font-semibold shadow-2xl border border-[#E9DCD2]/50 transition-all transform hover:scale-105 active:scale-95 animate-bounce`}
            >
              <span>Bước Vào Lễ Đường</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}

          <p className="text-[11px] sm:text-xs text-[#E9DCD2]/70 font-serif italic text-center">
            {isOpen ? 'Chạm vào nút để xem toàn bộ chi tiết ngày cưới ✨' : 'Nhạc cưới du dương sẽ tự động phát khi mở thiệp ♫'}
          </p>
        </div>

      </div>
    </div>
  );
};
