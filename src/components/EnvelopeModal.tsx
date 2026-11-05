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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#211B18]/85 backdrop-blur-md overflow-hidden animate-in fade-in duration-300">
      
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#596B4F]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-[#873442]/20 rounded-full blur-3xl animate-pulse" />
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
            Chạm vào con dấu sáp niêm phong để mở thiệp
          </p>
        </div>

        {/* 3D Envelope Scene (Strictly symmetrical & centered) */}
        <div className="relative perspective-1000 w-full max-w-[340px] sm:max-w-[430px] h-[230px] sm:h-[280px]">
          
          {/* Main Envelope Box */}
          <div className={`relative w-full h-full preserve-3d transition-transform duration-700 ${!isOpen ? 'envelope-float' : ''}`}>
            
            {/* 1. Envelope Back Wall (Interior of the pocket) */}
            <div className="absolute inset-0 bg-[#E6DCD1] rounded-b-2xl border border-[#A7AD91]/50 shadow-2xl overflow-hidden z-0">
              {/* Vintage botanical wallpaper pattern inside */}
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `radial-gradient(#596B4F 1px, transparent 1px), radial-gradient(#873442 1px, transparent 1px)`,
                  backgroundSize: '16px 16px',
                  backgroundPosition: '0 0, 8px 8px'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#2A2420]/25 via-transparent to-transparent" />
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
                    {isBride ? '✦ Tư Gia Nhà Gái — Tà Hine, Lâm Đồng ✦' : '✦ Tư Gia Nhà Trai — Lâm Sơn, Khánh Hòa ✦'}
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Envelope Pocket Flaps (Left, Right, Bottom) - 100% Opaque to prevent gaps */}
            <div className="absolute inset-0 pointer-events-none z-20">
              <svg 
                viewBox="0 0 100 100" 
                preserveAspectRatio="none" 
                className="w-full h-full drop-shadow-md"
              >
                <defs>
                  <linearGradient id="pocketLeftGrad" x1="0%" y1="0%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#EDE5DC" />
                    <stop offset="100%" stopColor="#E2D8CC" />
                  </linearGradient>
                  <linearGradient id="pocketRightGrad" x1="100%" y1="0%" x2="0%" y2="50%">
                    <stop offset="0%" stopColor="#E8E0D6" />
                    <stop offset="100%" stopColor="#DED3C6" />
                  </linearGradient>
                  <linearGradient id="pocketBottomGrad" x1="50%" y1="100%" x2="50%" y2="0%">
                    <stop offset="0%" stopColor="#F5EDE4" />
                    <stop offset="100%" stopColor="#E5DBCE" />
                  </linearGradient>
                </defs>

                {/* Left Fold */}
                <polygon points="0,0 50,55 0,100" fill="url(#pocketLeftGrad)" stroke="#C8BFB3" strokeWidth="0.3" />

                {/* Right Fold */}
                <polygon points="100,0 50,55 100,100" fill="url(#pocketRightGrad)" stroke="#C8BFB3" strokeWidth="0.3" />

                {/* Bottom Up Fold (Rises to Y=42 to ensure ample overlap with Top Flap at Y=58) */}
                <polygon points="0,100 50,42 100,100" fill="url(#pocketBottomGrad)" stroke="#C2B8AC" strokeWidth="0.4" />

                {/* Hairline seam */}
                <polyline points="0,100 50,42 100,100" fill="none" stroke="#A7AD91" strokeWidth="0.5" strokeOpacity="0.4" />
              </svg>
            </div>

            {/* 4. Top Flap with 3D Flip Open (Symmetrical triangle with Real Wax Seal & Flower Twig) */}
            <div
              className={`absolute top-0 left-0 right-0 h-[58%] transition-transform duration-700 ease-in-out preserve-3d cursor-pointer ${
                isOpen 
                  ? '-rotate-x-180 z-0 pointer-events-none' 
                  : 'rotate-x-0 z-40'
              }`}
              style={{ transformOrigin: 'top center' }}
              onClick={handleTriggerOpen}
            >
              {/* Triangular Flap Body */}
              <svg 
                viewBox="0 0 100 100" 
                preserveAspectRatio="none" 
                className="w-full h-full drop-shadow-lg"
              >
                <defs>
                  <linearGradient id="topFlapPureGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#F4EDE4" />
                    <stop offset="100%" stopColor="#DFD5C8" />
                  </linearGradient>
                </defs>
                {/* Triangular top flap pointing downwards to exact (50, 100) */}
                <polygon 
                  points="0,0 50,100 100,0" 
                  fill="url(#topFlapPureGrad)" 
                  stroke="#BAAF9F" 
                  strokeWidth="0.4" 
                />
                {/* Elegant inner dashed hairline */}
                <polyline 
                  points="4,2 50,94 96,2" 
                  fill="none" 
                  stroke="#873442" 
                  strokeWidth="0.4" 
                  strokeOpacity="0.35" 
                  strokeDasharray="2 1.5"
                />
              </svg>

              {/* REAL ORGANIC WAX SEAL WITH DELICATE BOTANICAL FLOWER SPRIG */}
              {/* Perfectly centered on triangle tip: strictly fixed with inline transform to guarantee no override */}
              <div 
                className="absolute pointer-events-auto"
                style={{
                  left: '50%',
                  top: '100%',
                  transform: 'translate(-50%, -50%)',
                  zIndex: 50
                }}
                onClick={handleTriggerOpen}
                title="Chạm để mở thiệp cưới"
              >
                {/* Inner Scaling Container (Scales without moving origin) */}
                <div className={`relative flex items-center justify-center cursor-pointer transition-opacity duration-300 ${!isOpen ? 'wax-seal-scale' : 'opacity-0 scale-75'}`}>
                  
                  {/* Botanical Sprig (Extended across seal, completely transparent background) */}
                  <svg 
                    viewBox="0 0 160 160" 
                    className="absolute pointer-events-none"
                    style={{
                      width: '140px',
                      height: '140px',
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%) rotate(-25deg)',
                      zIndex: 1,
                      overflow: 'visible'
                    }}
                  >
                    {/* Main curved branch */}
                    <path 
                      d="M 25,145 Q 65,85 135,18" 
                      stroke="#5E4E38" 
                      strokeWidth="2.2" 
                      strokeLinecap="round" 
                      fill="none" 
                    />
                    {/* Secondary upper branch */}
                    <path 
                      d="M 95,55 Q 120,44 140,28" 
                      stroke="#5E4E38" 
                      strokeWidth="1.6" 
                      strokeLinecap="round" 
                      fill="none" 
                    />
                    {/* Secondary lower branch */}
                    <path 
                      d="M 60,95 Q 38,88 24,78" 
                      stroke="#5E4E38" 
                      strokeWidth="1.6" 
                      strokeLinecap="round" 
                      fill="none" 
                    />

                    {/* Lush Eucalyptus / Olive leaves */}
                    {/* Top leaf cluster */}
                    <path d="M 135,18 Q 155,14 148,28 Q 138,32 135,18 Z" fill="#526A47" />
                    <path d="M 125,32 Q 142,38 132,50 Q 120,46 125,32 Z" fill="#6E8A63" />
                    <path d="M 108,46 Q 126,52 118,62 Q 106,56 108,46 Z" fill="#526A47" />
                    
                    {/* Bottom leaf cluster */}
                    <path d="M 54,102 Q 36,108 42,120 Q 52,114 54,102 Z" fill="#6E8A63" />
                    <path d="M 38,86 Q 18,80 22,68 Q 34,74 38,86 Z" fill="#526A47" />

                    {/* Delicate 5-petal white baby's breath blossoms */}
                    {/* Top cluster */}
                    <g transform="translate(142, 22)">
                      <circle cx="0" cy="-3" r="2.2" fill="#FFFDF8" />
                      <circle cx="3" cy="-1" r="2.2" fill="#FFFDF8" />
                      <circle cx="2" cy="3" r="2.2" fill="#FFFDF8" />
                      <circle cx="-2" cy="3" r="2.2" fill="#FFFDF8" />
                      <circle cx="-3" cy="-1" r="2.2" fill="#FFFDF8" />
                      <circle cx="0" cy="0" r="1.4" fill="#D9A84E" />
                    </g>
                    <g transform="translate(128, 48)">
                      <circle cx="0" cy="-2.5" r="1.8" fill="#FFFDF8" />
                      <circle cx="2.5" cy="-1" r="1.8" fill="#FFFDF8" />
                      <circle cx="1.8" cy="2.5" r="1.8" fill="#FFFDF8" />
                      <circle cx="-1.8" cy="2.5" r="1.8" fill="#FFFDF8" />
                      <circle cx="-2.5" cy="-1" r="1.8" fill="#FFFDF8" />
                      <circle cx="0" cy="0" r="1.1" fill="#D9A84E" />
                    </g>

                    {/* Bottom cluster */}
                    <g transform="translate(24, 76)">
                      <circle cx="0" cy="-2.5" r="1.8" fill="#FFFDF8" />
                      <circle cx="2.5" cy="-1" r="1.8" fill="#FFFDF8" />
                      <circle cx="1.8" cy="2.5" r="1.8" fill="#FFFDF8" />
                      <circle cx="-1.8" cy="2.5" r="1.8" fill="#FFFDF8" />
                      <circle cx="-2.5" cy="-1" r="1.8" fill="#FFFDF8" />
                      <circle cx="0" cy="0" r="1.1" fill="#D9A84E" />
                    </g>
                  </svg>

                  {/* Real Melted Wax Seal (Organic wavy edges, specular shine, gold 囍) */}
                  <svg 
                    viewBox="0 0 100 100" 
                    className="relative cursor-pointer transition-transform hover:scale-105 active:scale-95"
                    style={{
                      width: '74px',
                      height: '74px',
                      zIndex: 2,
                      filter: 'drop-shadow(0 6px 14px rgba(60, 10, 20, 0.55))'
                    }}
                  >
                    <defs>
                      <radialGradient id="pureWaxGrad" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#A8283D" />
                        <stop offset="30%" stopColor="#871A2C" />
                        <stop offset="68%" stopColor="#63101E" />
                        <stop offset="100%" stopColor="#3F0712" />
                      </radialGradient>
                      
                      <radialGradient id="pureBasinGrad" cx="45%" cy="45%" r="55%">
                        <stop offset="0%" stopColor="#590C19" />
                        <stop offset="65%" stopColor="#751626" />
                        <stop offset="100%" stopColor="#3B050F" />
                      </radialGradient>
                      
                      <linearGradient id="pureGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF2BF" />
                        <stop offset="45%" stopColor="#DEAC42" />
                        <stop offset="100%" stopColor="#FFECA8" />
                      </linearGradient>
                    </defs>

                    {/* Organic Melted Wax Outer Puddle */}
                    <path 
                      d="M 50,6 
                         C 64,5 74,13 82,20 
                         C 91,28 97,38 96,50 
                         C 95,64 88,74 81,83 
                         C 72,92 59,96 47,95 
                         C 33,94 22,89 14,79 
                         C 6,68 4,55 7,42 
                         C 10,29 19,17 30,11 
                         C 39,6 44,6 50,6 Z" 
                      fill="url(#pureWaxGrad)" 
                    />

                    {/* Specular Wax Highlight */}
                    <path 
                      d="M 28,15 C 38,9 52,9 66,13 C 76,17 84,26 88,36" 
                      fill="none" 
                      stroke="#FF8A9C" 
                      strokeWidth="2.2" 
                      strokeLinecap="round" 
                      strokeOpacity="0.45" 
                    />

                    {/* Pressed Basin Ring */}
                    <circle cx="50" cy="51" r="27" fill="url(#pureBasinGrad)" stroke="#30040B" strokeWidth="1.2" />
                    <circle cx="50" cy="51" r="26" fill="none" stroke="#A8283D" strokeWidth="0.8" strokeOpacity="0.5" />

                    {/* Golden Embossed '囍' Double Happiness Character */}
                    <text 
                      x="50" 
                      y="59" 
                      textAnchor="middle" 
                      fontFamily="'Playfair Display', 'Times New Roman', serif" 
                      fontSize="25" 
                      fontWeight="bold" 
                      fill="url(#pureGoldGrad)" 
                      style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.85))' }}
                    >
                      囍
                    </text>
                  </svg>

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
              className="flex items-center gap-2.5 px-8 sm:px-10 py-3.5 rounded-full bg-gradient-to-r from-[#873442] to-[#682430] hover:from-[#762C39] hover:to-[#571B25] text-white text-xs sm:text-sm font-serif uppercase tracking-widest font-semibold shadow-2xl border border-[#E9DCD2]/50 transition-all transform hover:scale-105 active:scale-95 animate-bounce"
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
