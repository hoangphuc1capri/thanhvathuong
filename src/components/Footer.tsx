import React from 'react';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-16 px-4 text-center bg-vintage-deepGreen text-vintage-cream relative overflow-hidden border-t-4 border-vintage-gold">
      
      {/* Decorative Ornaments */}
      <div className="max-w-md mx-auto space-y-4 relative z-10">
        
        {/* Monogram */}
        <div className="w-16 h-16 mx-auto rounded-full border-2 border-vintage-gold flex items-center justify-center bg-vintage-green/50 shadow-inner">
          <span className="text-vintage-goldLight text-2xl font-serif">囍</span>
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl text-vintage-goldLight font-bold">
          Văn Thanh & Hoài Thương
        </h3>

        <p className="font-serif italic text-xs sm:text-sm text-vintage-goldLight/90 max-w-sm mx-auto leading-relaxed pt-1">
          “Nguyện cùng nhau già đi, cùng nhau đón những sớm mai an yên và sẻ chia mọi ngọt bùi của cuộc đời.”
        </p>

        <p className="text-xs sm:text-sm text-vintage-cream/80 max-w-sm mx-auto leading-relaxed italic pt-2">
          Cảm ơn quý khách đã luôn yêu thương, đồng hành và là một phần đặc biệt trong ngày trọng đại của chúng em!
        </p>

        <div className="flex items-center justify-center gap-2 text-vintage-gold text-xs pt-2">
          <span>Trân Trọng & Biết Ơn</span>
          <Heart className="w-3.5 h-3.5 fill-current text-vintage-ruby" />
        </div>

        <p className="text-[10px] text-vintage-cream/40 pt-6">
          © 2026 Võ Văn Thanh & Phùng Thị Hoài Thương Wedding Invitation
        </p>

      </div>
    </footer>
  );
};
