import React, { useState, useEffect } from 'react';
import { Wish } from '../types';
import { getStoredWishes, saveStoredWishes } from '../utils/storage';
import { MessageSquareHeart, Heart, Send, Sparkles } from 'lucide-react';
import { fireWeddingConfetti } from '../utils/confetti';

interface WishesSectionProps {
  initialGuestName?: string;
}

export const WishesSection: React.FC<WishesSectionProps> = ({ initialGuestName = '' }) => {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [authorName, setAuthorName] = useState(initialGuestName);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setWishes(getStoredWishes());
  }, []);

  const handleSendWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !content.trim()) return;

    setIsSubmitting(true);
    const newWish: Wish = {
      id: `w-${Date.now()}`,
      guestName: authorName.trim(),
      content: content.trim(),
      createdAt: Date.now(),
      likes: 1
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    saveStoredWishes(updated);
    setContent('');
    setIsSubmitting(false);

    fireWeddingConfetti();
  };

  const handleLike = (id: string) => {
    const updated = wishes.map((w) => {
      if (w.id === id) {
        return { ...w, likes: w.likes + 1 };
      }
      return w;
    });
    setWishes(updated);
    saveStoredWishes(updated);
    fireWeddingConfetti();
  };

  const quickMessages = [
    'Chúc hai bạn trăm năm hạnh phúc, đầu bạc răng long! 💖',
    'Chúc đôi tân lang tân nương mãi ngọt ngào, sớm có baby kháu khỉnh! 👶',
    'Mừng ngày vui của hai bạn, luôn yêu thương và thấu hiểu nhau nhé! ✨'
  ];

  return (
    <section className="py-14 px-4 max-w-3xl mx-auto">
      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-card-soft border border-vintage-gold/40">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <MessageSquareHeart className="w-4 h-4 text-vintage-ruby" />
            <p className="text-xs uppercase tracking-[0.25em] text-vintage-gold font-semibold">
              Sổ Lưu Bút
            </p>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-vintage-deepGreen font-bold">
            Gửi Lời Chúc Phúc
          </h2>
          <p className="text-xs sm:text-sm text-vintage-textMuted mt-1.5 italic">
            Những lời chúc tốt đẹp của bạn là món quà tinh thần vô giá cho Văn Thanh & Hoài Thương
          </p>
        </div>

        {/* Wish Form */}
        <form onSubmit={handleSendWish} className="space-y-4 mb-8">
          <div>
            <label className="block text-xs font-semibold text-vintage-deepGreen uppercase tracking-wider mb-1.5">
              Tên của bạn:
            </label>
            <input
              type="text"
              required
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Ví dụ: Bạn Tuấn, Gia đình Bác Ba..."
              className="w-full px-4 py-2.5 rounded-xl border border-vintage-gold/40 focus:outline-none focus:ring-2 focus:ring-vintage-green bg-vintage-warmBg/50 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-vintage-deepGreen uppercase tracking-wider mb-1.5">
              Lời chúc gửi đến dâu rể:
            </label>
            <textarea
              required
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Nhập lời chúc chân thành của bạn tại đây..."
              className="w-full px-4 py-2.5 rounded-xl border border-vintage-gold/40 focus:outline-none focus:ring-2 focus:ring-vintage-green bg-vintage-warmBg/50 text-sm resize-none"
            />
          </div>

          {/* Quick message suggestions */}
          <div className="flex flex-wrap gap-1.5">
            {quickMessages.map((msg, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setContent(msg)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-vintage-warmBg hover:bg-vintage-gold/20 text-vintage-textMuted hover:text-vintage-deepGreen border border-vintage-gold/20 transition-colors"
              >
                + {msg}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-6 rounded-xl bg-vintage-ruby hover:bg-vintage-deepRuby text-white font-serif text-sm sm:text-base font-semibold shadow-md flex items-center justify-center gap-2 transition-all group"
          >
            <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            <span>Gửi Lời Chúc Mừng</span>
            <Sparkles className="w-4 h-4 text-vintage-goldLight" />
          </button>
        </form>

        {/* Wishes List */}
        <div className="space-y-3.5 pt-4 border-t border-vintage-gold/20">
          <h4 className="text-xs uppercase tracking-wider font-bold text-vintage-deepGreen mb-3">
            Lời chúc từ người thương ({wishes.length})
          </h4>

          {wishes.map((wish) => (
            <div
              key={wish.id}
              className="p-4 rounded-2xl bg-vintage-warmBg/60 border border-vintage-gold/20 flex items-start justify-between gap-3"
            >
              <div>
                <h5 className="font-serif font-bold text-sm text-vintage-deepGreen">
                  {wish.guestName}
                </h5>
                <p className="text-xs sm:text-sm text-vintage-textMain mt-1 leading-relaxed">
                  {wish.content}
                </p>
                <span className="text-[10px] text-vintage-textMuted mt-1 inline-block">
                  {new Date(wish.createdAt).toLocaleDateString('vi-VN')}
                </span>
              </div>

              <button
                onClick={() => handleLike(wish.id)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-vintage-ruby border border-vintage-ruby/30 hover:bg-vintage-ruby hover:text-white transition-all text-xs font-medium shadow-sm flex-shrink-0"
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>{wish.likes}</span>
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

