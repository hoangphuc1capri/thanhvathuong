import React, { useState, useEffect } from 'react';
import { WeddingSide } from '../types';

interface HeroSectionProps {
  guestName?: string;
  salutation?: string;
  side: WeddingSide;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  guestName,
  salutation = 'Kính mời',
  side
}) => {
  const isBride = side === 'bride';
  const targetDateStr = isBride ? '2026-12-12T11:30:00' : '2026-12-13T11:00:00';

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const difference = new Date(targetDateStr).getTime() - new Date().getTime();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDateStr]);

  return (
    <section className="relative pt-8 pb-16 px-4 text-center max-w-4xl mx-auto">
      
      {/* Top Monogram Seal & Olive Leaf Accent */}
      <div className="flex flex-col items-center justify-center mb-6">
        <div className="w-14 h-14 rounded-full border-2 border-[#A7AD91]/60 flex items-center justify-center bg-[#FFFDF8] shadow-sm mb-3">
          <span className="text-[#873442] font-serif text-2xl select-none">囍</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-12 bg-[#A7AD91]/50" />
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#596B4F] font-serif font-semibold flex items-center gap-2">
            <span>🌿</span>
            <span>{isBride ? 'Thiệp Mời Vu Quy' : 'Thiệp Mời Thành Hôn'}</span>
            <span>🌿</span>
          </p>
          <span className="h-[1px] w-12 bg-[#A7AD91]/50" />
        </div>
      </div>

      {/* Couple Names - Burgundy (#873442) */}
      <div className="space-y-1 my-3">
        {isBride ? (
          <>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#873442] font-normal tracking-wide uppercase">
              Phùng Thị Hoài Thương
            </h1>
            <div className="flex items-center justify-center gap-4 my-2">
              <span className="h-[1px] w-16 bg-[#A7AD91]/40" />
              <span className="font-cursive text-3xl sm:text-4xl text-[#596B4F] font-normal">&</span>
              <span className="h-[1px] w-16 bg-[#A7AD91]/40" />
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#873442] font-normal tracking-wide uppercase">
              Võ Văn Thanh
            </h1>
          </>
        ) : (
          <>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#873442] font-normal tracking-wide uppercase">
              Võ Văn Thanh
            </h1>
            <div className="flex items-center justify-center gap-4 my-2">
              <span className="h-[1px] w-16 bg-[#A7AD91]/40" />
              <span className="font-cursive text-3xl sm:text-4xl text-[#596B4F] font-normal">&</span>
              <span className="h-[1px] w-16 bg-[#A7AD91]/40" />
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#873442] font-normal tracking-wide uppercase">
              Phùng Thị Hoài Thương
            </h1>
          </>
        )}
      </div>

      {/* Date & Event Subtitle */}
      <div className="mt-4 mb-5">
        <p className="text-xs sm:text-sm font-serif tracking-[0.25em] text-[#332D2A] uppercase font-medium">
          {isBride ? 'Thứ Bảy, 12 Tháng 12 Năm 2026' : 'Chủ Nhật, 13 Tháng 12 Năm 2026'}
        </p>
        <p className="text-[11px] font-serif italic text-[#596B4F] mt-1 font-medium">
          {isBride ? '✦ Tư Gia Nhà Gái — Tà Hine, Lâm Đồng ✦' : '✦ Tư Gia Nhà Trai — Lâm Sơn, Khánh Hòa ✦'}
        </p>
      </div>

      {/* Romantic Wedding Quote */}
      <p className="font-serif italic text-[#332D2A]/80 text-sm sm:text-base max-w-lg mx-auto my-5 px-4 leading-relaxed">
        “Tình yêu không phải là tìm một ai đó hoàn hảo, mà là học cách nhìn thấy những điều tuyệt vời nơi một con người chưa hoàn hảo.”
      </p>

      {/* Main Arch Hero Photo Frame - Giữ ảnh cưới làm trung tâm, điểm xuyết họa tiết lá xanh rêu */}
      <div className="relative max-w-sm sm:max-w-md mx-auto my-8">
        
        {/* Botanical Leaf SVG Accents - Xanh Rêu (#596B4F) */}
        <div className="absolute -top-6 -left-6 w-16 h-16 pointer-events-none text-[#596B4F]/40 transform -rotate-12">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 C60 30 90 40 100 50 C70 60 60 90 50 100 C40 70 10 60 0 50 C30 40 40 10 50 0 Z" opacity="0.3" />
            <path d="M50 10 Q65 45 90 50 Q55 65 50 90 Q45 55 10 50 Q45 45 50 10 Z" />
          </svg>
        </div>
        <div className="absolute -bottom-4 -right-6 w-16 h-16 pointer-events-none text-[#596B4F]/40 transform rotate-45">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 C60 30 90 40 100 50 C70 60 60 90 50 100 C40 70 10 60 0 50 C30 40 40 10 50 0 Z" opacity="0.3" />
            <path d="M50 10 Q65 45 90 50 Q55 65 50 90 Q45 55 10 50 Q45 45 50 10 Z" />
          </svg>
        </div>

        {/* Decorative leafy badge overlay */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#596B4F] text-[#FFFDF8] text-[11px] font-serif tracking-widest uppercase mb-3 shadow-sm border border-[#A7AD91]">
          <span>🌿</span>
          <span>Save The Date</span>
          <span>🌿</span>
        </div>

        <div className="p-3 bg-[#E9DCD2]/60 rounded-t-[160px] rounded-b-2xl shadow-xl border border-[#A7AD91]/50">
          <div className="relative rounded-t-[148px] rounded-b-xl overflow-hidden aspect-[3/4.2] bg-[#FFFDF8]">
            <img
              src="/photos/hero_cover.jpg"
              alt="Võ Văn Thanh & Phùng Thị Hoài Thương"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span className="font-cursive text-2xl sm:text-3xl text-[#FFFDF8] drop-shadow">
                Thanh <br></br> Thương
              </span>
            </div>
          </div>
        </div>

        {/* Poetic quote beneath photo */}
        <p className="font-serif italic text-xs sm:text-sm text-[#332D2A]/75 mt-5 px-4 leading-relaxed max-w-sm mx-auto">
          “Gặp được người mình muốn chở che suốt cuộc đời, đó là duyên phận. Được cùng người ấy nắm tay bước vào lễ đường, đó là hạnh phúc trọn vẹn.”
        </p>
      </div>

      {/* Personalized Invitation Note (If guest is specified) */}
      {guestName && (
        <div className="max-w-md mx-auto my-8 p-6 bg-[#E9DCD2]/50 rounded-2xl border border-[#A7AD91]/50 shadow-sm text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#596B4F] font-serif font-semibold">
            {salutation}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#873442] font-bold my-1.5">
            {guestName}
          </h2>
          <p className="text-xs text-[#332D2A]/80 font-serif italic leading-relaxed">
            Đến tham dự buổi tiệc thân mật chung vui cùng cô dâu Hoài Thương và chú rể Văn Thanh trong ngày trọng đại nhất cuộc đời!
          </p>
        </div>
      )}

      {/* Countdown: Nền xanh rêu (#596B4F), số trắng (#FFFDF8) theo đúng đặc tả! */}
      <div className="max-w-md mx-auto mt-10 p-5 rounded-2xl bg-[#596B4F] text-[#FFFDF8] shadow-md border border-[#A7AD91]">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#E9DCD2] font-serif font-semibold mb-3">
          Thời Gian Còn Lại
        </p>
        <div className="flex items-center justify-center gap-6 sm:gap-8 font-serif">
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-bold text-[#FFFDF8]">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#E9DCD2] mt-0.5">Ngày</span>
          </div>
          <span className="text-[#A7AD91] text-lg">/</span>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-bold text-[#FFFDF8]">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#E9DCD2] mt-0.5">Giờ</span>
          </div>
          <span className="text-[#A7AD91] text-lg">/</span>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-bold text-[#FFFDF8]">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#E9DCD2] mt-0.5">Phút</span>
          </div>
          <span className="text-[#A7AD91] text-lg">/</span>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-bold text-[#E9DCD2]">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#E9DCD2] mt-0.5">Giây</span>
          </div>
        </div>
      </div>

    </section>
  );
};
