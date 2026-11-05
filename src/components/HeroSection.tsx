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
  const targetDateStr = isBride ? '2026-12-12T11:30:00' : '2026-12-13T11:30:00';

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
      
      {/* Top Monogram Seal */}
      <div className="flex flex-col items-center justify-center mb-6">
        <div className="w-14 h-14 rounded-full border-2 border-[#C83E4D]/40 flex items-center justify-center bg-white shadow-sm mb-3">
          <span className="text-[#8B1E2D] font-serif text-2xl select-none">囍</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-12 bg-[#C83E4D]/30" />
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#8B1E2D] font-serif font-semibold">
            {isBride ? 'Thiệp Mời Vu Quy' : 'Thiệp Mời Thành Hôn'}
          </p>
          <span className="h-[1px] w-12 bg-[#C83E4D]/30" />
        </div>
      </div>

      {/* Couple Names - Đỏ Burgundy (#8B1E2D) */}
      <div className="space-y-1 my-3">
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#8B1E2D] font-normal tracking-wide uppercase">
          Võ Văn Thanh
        </h1>
        <div className="flex items-center justify-center gap-4 my-2">
          <span className="h-[1px] w-16 bg-[#C83E4D]/30" />
          <span className="font-cursive text-3xl sm:text-4xl text-[#C83E4D] font-normal">&</span>
          <span className="h-[1px] w-16 bg-[#C83E4D]/30" />
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#8B1E2D] font-normal tracking-wide uppercase">
          Phùng Thị Hoài Thương
        </h1>
      </div>

      {/* Date & Event Subtitle */}
      <div className="mt-4 mb-5">
        <p className="text-xs sm:text-sm font-serif tracking-[0.25em] text-[#8B1E2D] uppercase font-medium">
          {isBride ? 'Thứ Bảy, 12 Tháng 12 Năm 2026' : 'Chủ Nhật, 13 Tháng 12 Năm 2026'}
        </p>
        <p className="text-[11px] font-serif italic text-[#C83E4D] mt-1 font-medium">
          {isBride ? '✦ Tư Gia Nhà Gái — Tà Hine, Lâm Đồng ✦' : '✦ Nhà Hàng Hoa Viên Ngọc Bích — Khánh Hòa ✦'}
        </p>
      </div>

      {/* Romantic Wedding Quote */}
      <p className="font-serif italic text-[#6B5458] text-sm sm:text-base max-w-lg mx-auto my-5 px-4 leading-relaxed">
        “Tình yêu không phải là tìm một ai đó hoàn hảo, mà là học cách nhìn thấy những điều tuyệt vời nơi một con người chưa hoàn hảo.”
      </p>

      {/* Main Arch Hero Photo Frame - Nền trắng (#FFFFFF), viền hoa hồng (#F0D5D8) */}
      <div className="relative max-w-sm sm:max-w-md mx-auto my-8">
        <div className="p-3 bg-white rounded-t-[160px] rounded-b-2xl shadow-xl border border-[#F0D5D8]">
          <div className="relative rounded-t-[148px] rounded-b-xl overflow-hidden aspect-[3/4.2] bg-[#FFF5F3]">
            <img
              src="/photos/hero_cover.jpg"
              alt="Võ Văn Thanh & Phùng Thị Hoài Thương"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span className="font-cursive text-2xl sm:text-3xl text-white drop-shadow">
                Thanh & Thương
              </span>
            </div>
          </div>
        </div>

        {/* Poetic quote beneath the photo */}
        <p className="font-serif italic text-xs sm:text-sm text-[#6B5458] mt-5 px-4 leading-relaxed max-w-sm mx-auto">
          “Gặp được người mình muốn chở che suốt cuộc đời, đó là duyên phận. Được cùng người ấy nắm tay bước vào lễ đường, đó là hạnh phúc trọn vẹn.”
        </p>
      </div>

      {/* Personalized Invitation Note (If guest is specified) */}
      {guestName && (
        <div className="max-w-md mx-auto my-8 p-6 bg-white rounded-2xl border border-[#F0D5D8] shadow-sm text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C83E4D] font-serif font-semibold">
            {salutation}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#8B1E2D] font-bold my-1.5">
            {guestName}
          </h2>
          <p className="text-xs text-[#6B5458] font-serif italic leading-relaxed">
            Đến tham dự buổi tiệc thân mật chung vui cùng gia đình chúng em trong ngày trọng đại nhất cuộc đời!
          </p>
        </div>
      )}

      {/* Minimalist Countdown - Đỏ Burgundy & Đỏ Rose */}
      <div className="max-w-md mx-auto mt-10 pt-6 border-t border-[#F0D5D8]">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#8B1E2D] font-serif font-semibold mb-4">
          Thời Gian Còn Lại
        </p>
        <div className="flex items-center justify-center gap-6 sm:gap-8 font-serif">
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-medium text-[#8B1E2D]">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#6B5458] mt-0.5">Ngày</span>
          </div>
          <span className="text-[#C83E4D]/30 text-lg">/</span>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-medium text-[#8B1E2D]">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#6B5458] mt-0.5">Giờ</span>
          </div>
          <span className="text-[#C83E4D]/30 text-lg">/</span>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-medium text-[#8B1E2D]">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#6B5458] mt-0.5">Phút</span>
          </div>
          <span className="text-[#C83E4D]/30 text-lg">/</span>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-medium text-[#C83E4D]">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#6B5458] mt-0.5">Giây</span>
          </div>
        </div>
      </div>

    </section>
  );
};
