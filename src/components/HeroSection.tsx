import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Heart, Sparkles } from 'lucide-react';
import { WeddingSide } from '../types';

interface HeroSectionProps {
  guestName?: string;
  salutation?: string;
  currentSide: WeddingSide;
  onSideChange: (side: WeddingSide) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  guestName,
  salutation = 'Thân mời',
  currentSide,
  onSideChange
}) => {
  // Target date is Dec 12, 2026 for bride, Dec 13, 2026 for groom
  const targetDateStr = currentSide === 'groom' ? '2026-12-13T11:30:00' : '2026-12-12T11:30:00';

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
    <section className="relative overflow-hidden pt-8 pb-14 px-4 text-center">
      {/* Decorative floral background aura */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-96 bg-gradient-to-b from-vintage-goldLight/20 via-vintage-lightGreen/30 to-transparent blur-2xl -z-10 pointer-events-none" />

      {/* Guest Greeting Banner */}
      {guestName && (
        <div className="max-w-md mx-auto mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 shadow-sm border border-vintage-gold/40 backdrop-blur-md animate-fade-in">
          <Sparkles className="w-4 h-4 text-vintage-gold flex-shrink-0" />
          <span className="text-xs sm:text-sm text-vintage-textMuted font-medium">
            {salutation}: <strong className="text-vintage-ruby font-semibold">{guestName}</strong>
          </span>
        </div>
      )}

      {/* Side Switcher Pill Tabs */}
      <div className="max-w-md mx-auto mb-8 bg-white/80 p-1.5 rounded-full shadow-md border border-vintage-gold/30 flex items-center justify-between">
        <button
          onClick={() => onSideChange('bride')}
          className={`flex-1 py-2 px-3 rounded-full text-xs sm:text-sm font-medium transition-all ${
            currentSide === 'bride'
              ? 'bg-vintage-green text-white shadow-sm'
              : 'text-vintage-textMuted hover:text-vintage-deepGreen'
          }`}
        >
          👰 Tiệc Nhà Gái (12/12)
        </button>
        <button
          onClick={() => onSideChange('groom')}
          className={`flex-1 py-2 px-3 rounded-full text-xs sm:text-sm font-medium transition-all ${
            currentSide === 'groom'
              ? 'bg-vintage-ruby text-white shadow-sm'
              : 'text-vintage-textMuted hover:text-vintage-deepRuby'
          }`}
        >
          🤵 Tiệc Nhà Trai (13/12)
        </button>
        <button
          onClick={() => onSideChange('both')}
          className={`py-2 px-3 rounded-full text-xs font-medium transition-all ${
            currentSide === 'both'
              ? 'bg-vintage-gold text-white shadow-sm'
              : 'text-vintage-textMuted hover:text-vintage-gold'
          }`}
          title="Xem lịch trình cả 2 nhà"
        >
          Cả hai
        </button>
      </div>

      {/* Vintage Monogram / Header */}
      <div className="flex items-center justify-center gap-3 mb-3">
        <div className="h-[1px] w-12 bg-vintage-gold/60" />
        <span className="text-xs uppercase tracking-[0.3em] text-vintage-gold font-bold">
          Save The Date
        </span>
        <div className="h-[1px] w-12 bg-vintage-gold/60" />
      </div>

      {/* Couple Names */}
      <div className="my-2">
        <h1 className="font-serif text-4xl sm:text-6xl text-vintage-deepGreen font-bold tracking-tight">
          Võ Văn Thanh
        </h1>
        <div className="flex items-center justify-center gap-4 my-2">
          <span className="h-[1px] w-16 bg-vintage-gold/40" />
          <span className="font-cursive text-3xl sm:text-4xl text-vintage-ruby select-none">&</span>
          <span className="h-[1px] w-16 bg-vintage-gold/40" />
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl text-vintage-deepGreen font-bold tracking-tight">
          Phùng Thị Hoài Thương
        </h1>
      </div>

      <p className="font-serif italic text-vintage-textMuted text-sm sm:text-base max-w-lg mx-auto my-4 px-4 leading-relaxed">
        "Tình yêu không phải là tìm một ai đó hoàn hảo, mà là học cách nhìn thấy những điều tuyệt vời nơi một con người chưa hoàn hảo."
      </p>

      {/* Hero Photo with Vintage Arch Frame */}
      <div className="relative max-w-sm sm:max-w-md mx-auto my-6 px-4">
        <div className="relative rounded-t-[140px] rounded-b-2xl overflow-hidden shadow-2xl border-4 border-white/90 vintage-border bg-white p-2">
          <div className="rounded-t-[132px] rounded-b-xl overflow-hidden aspect-[3/4] relative group">
            <img
              src="/photos/T_35.jpg"
              alt="Võ Văn Thanh & Phùng Thị Hoài Thương"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-0 right-0 text-white text-center px-4">
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs uppercase tracking-widest font-medium border border-white/30">
                Thành & Thương
              </span>
            </div>
          </div>
        </div>

        {/* Decorative Badge Overlay */}
        <div className="absolute -bottom-4 right-8 bg-vintage-ruby text-white p-3 rounded-full shadow-lg border-2 border-vintage-goldLight flex items-center justify-center animate-bounce" style={{ animationDuration: '3s' }}>
          <Heart className="w-5 h-5 fill-white" />
        </div>
      </div>

      {/* Countdown Timer */}
      <div className="max-w-lg mx-auto mt-10 px-4">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Clock className="w-4 h-4 text-vintage-gold" />
          <h3 className="text-xs uppercase tracking-widest font-semibold text-vintage-deepGreen">
            Đếm ngược đến ngày chung đôi ({currentSide === 'groom' ? '13/12 - Tiệc Nhà Trai' : '12/12 - Tiệc Nhà Gái'})
          </h3>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-3 bg-white/90 p-4 sm:p-5 rounded-2xl shadow-card-soft border border-vintage-gold/30 backdrop-blur-md">
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-vintage-warmBg">
            <span className="text-2xl sm:text-3xl font-serif font-bold text-vintage-deepGreen">
              {timeLeft.days}
            </span>
            <span className="text-[10px] sm:text-xs text-vintage-textMuted uppercase tracking-wider mt-1">
              Ngày
            </span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-vintage-warmBg">
            <span className="text-2xl sm:text-3xl font-serif font-bold text-vintage-deepGreen">
              {timeLeft.hours}
            </span>
            <span className="text-[10px] sm:text-xs text-vintage-textMuted uppercase tracking-wider mt-1">
              Giờ
            </span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-vintage-warmBg">
            <span className="text-2xl sm:text-3xl font-serif font-bold text-vintage-deepGreen">
              {timeLeft.minutes}
            </span>
            <span className="text-[10px] sm:text-xs text-vintage-textMuted uppercase tracking-wider mt-1">
              Phút
            </span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-vintage-warmBg">
            <span className="text-2xl sm:text-3xl font-serif font-bold text-vintage-ruby">
              {timeLeft.seconds}
            </span>
            <span className="text-[10px] sm:text-xs text-vintage-textMuted uppercase tracking-wider mt-1">
              Giây
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

