import React from 'react';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-16 px-4 text-center bg-[#3F4F37] text-[#FFFDF8] relative overflow-hidden border-t-4 border-[#596B4F]">
      
      {/* Decorative Ornaments */}
      <div className="max-w-md mx-auto space-y-4 relative z-10">
        
        {/* Monogram */}
        <div className="w-16 h-16 mx-auto rounded-full border-2 border-[#A7AD91] flex items-center justify-center bg-[#596B4F]/50 shadow-inner">
          <span className="text-[#FFFDF8] text-2xl font-serif">囍</span>
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFDF8] font-bold tracking-wide">
          Văn Thanh & Hoài Thương
        </h3>

        <p className="font-serif italic text-xs sm:text-sm text-[#E9DCD2] max-w-sm mx-auto leading-relaxed pt-1">
          “Nguyện cùng nhau già đi, cùng nhau đón những sớm mai an yên và sẻ chia mọi ngọt bùi của cuộc đời.”
        </p>

        <p className="text-xs sm:text-sm text-[#FFFDF8]/85 max-w-sm mx-auto leading-relaxed italic pt-2">
          Cảm ơn quý khách đã luôn yêu thương, đồng hành và là một phần đặc biệt trong ngày trọng đại của chúng em!
        </p>

        <div className="flex items-center justify-center gap-2 text-[#E9DCD2] text-xs pt-2">
          <span>Trân Trọng & Biết Ơn</span>
          <Heart className="w-3.5 h-3.5 fill-current text-[#873442]" />
        </div>

        <p className="text-[10px] text-[#FFFDF8]/60 pt-6">
          © 2026 Võ Văn Thanh & Phùng Thị Hoài Thương Wedding Invitation
        </p>

      </div>
    </footer>
  );
};
