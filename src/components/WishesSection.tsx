import React, { useState, useEffect } from 'react';
import { Wish } from '../types';
import { fetchWishes, sendWish, likeWish } from '../utils/api';
import { Heart, Send, Sparkles } from 'lucide-react';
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
    fetchWishes().then((data) => {
      // Filter out any mock wishes
      const realWishes = data.filter((w) => !['w-1', 'w-2', 'w-3'].includes(w.id));
      setWishes(realWishes);
    });
  }, []);

  const handleSendWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !content.trim()) return;

    setIsSubmitting(true);
    const newWish: Wish = {
      id: `wish-${Date.now()}`,
      guestName: authorName.trim(),
      content: content.trim(),
      createdAt: Date.now(),
      likes: 1
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    setContent('');
    setIsSubmitting(false);

    fireWeddingConfetti();
    await sendWish(newWish);
  };

  const handleLike = async (id: string) => {
    const updated = wishes.map((w) => {
      if (w.id === id) {
        return { ...w, likes: w.likes + 1 };
      }
      return w;
    });
    setWishes(updated);
    fireWeddingConfetti();
    await likeWish(id);
  };

  const quickMessages = [
    'Chúc hai bạn trăm năm hạnh phúc, đầu bạc răng long! 💖',
    'Chúc đôi tân lang tân nương mãi ngọt ngào, sớm có baby kháu khỉnh! 👶',
    'Mừng ngày vui của hai bạn, luôn yêu thương và thấu hiểu nhau nhé! ✨'
  ];

  return (
    <section className="py-14 px-4 max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-lg border border-[#C49E58]/40">
        
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#A88438] font-serif font-semibold mb-2">
            Sổ Lưu Bút
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1E3327] font-normal">
            Gửi Lời Chúc Phúc
          </h2>
          <div className="w-12 h-[1px] bg-[#C49E58]/50 mx-auto mt-3" />
        </div>

        {/* Wish Form */}
        <form onSubmit={handleSendWish} className="space-y-4 mb-8">
          <div>
            <label className="block text-xs font-serif font-medium text-[#1E3327] uppercase tracking-wider mb-1.5">
              Tên của bạn:
            </label>
            <input
              type="text"
              required
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Ví dụ: Bạn Tuấn, Gia đình Bác Ba..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#C49E58]/40 focus:outline-none focus:ring-1 focus:ring-[#2A4436] bg-[#FAF8F5] text-sm font-serif"
            />
          </div>

          <div>
            <label className="block text-xs font-serif font-medium text-[#1E3327] uppercase tracking-wider mb-1.5">
              Lời chúc gửi đến dâu rể:
            </label>
            <textarea
              required
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Nhập lời chúc chân thành của bạn tại đây..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#C49E58]/40 focus:outline-none focus:ring-1 focus:ring-[#2A4436] bg-[#FAF8F5] text-sm font-serif resize-none"
            />
          </div>

          {/* Quick suggestions */}
          <div className="flex flex-wrap gap-1.5">
            {quickMessages.map((msg, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setContent(msg)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-[#FAF8F5] hover:bg-[#E8DFD3] text-[#6B635B] hover:text-[#1E3327] border border-[#C49E58]/20 transition-colors font-serif"
              >
                + {msg}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-6 rounded-xl bg-[#8B263E] hover:bg-[#721F32] text-white font-serif text-sm tracking-wider uppercase font-medium shadow-md flex items-center justify-center gap-2 transition-all group"
          >
            <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            <span>Gửi Lời Chúc Mừng</span>
            <Sparkles className="w-4 h-4 text-[#E8D5B5]" />
          </button>
        </form>

        {/* Wishes List */}
        <div className="pt-6 border-t border-[#C49E58]/20">
          <h4 className="text-xs uppercase tracking-widest font-serif font-semibold text-[#1E3327] mb-4 text-center">
            {wishes.length > 0 ? `Lời Chúc Từ Người Thân & Bạn Bè (${wishes.length})` : 'Lời Chúc Mừng'}
          </h4>

          {wishes.length === 0 ? (
            <div className="py-8 text-center bg-[#FAF8F5] rounded-xl border border-dashed border-[#C49E58]/30 p-6">
              <p className="text-sm font-serif italic text-[#8C827A]">
                Chưa có lời chúc nào. Hãy là người đầu tiên gửi lời chúc phúc đến Văn Thanh & Hoài Thương nhé! ✨
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {wishes.map((wish) => {
                const dateObj = new Date(Number(wish.createdAt) || wish.createdAt);
                const dateStr = !isNaN(dateObj.getTime()) ? dateObj.toLocaleDateString('vi-VN') : '';

                return (
                  <div
                    key={wish.id}
                    className="p-4 rounded-xl bg-[#FAF8F5] border border-[#C49E58]/20 flex items-start justify-between gap-3"
                  >
                    <div>
                      <h5 className="font-serif font-bold text-sm text-[#1E3327]">
                        {wish.guestName}
                      </h5>
                      <p className="text-xs sm:text-sm text-[#524B45] font-serif mt-1 leading-relaxed">
                        {wish.content}
                      </p>
                      {dateStr && (
                        <span className="text-[10px] text-[#8C827A] font-serif mt-1.5 inline-block">
                          {dateStr}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => handleLike(wish.id)}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#8B263E] border border-[#8B263E]/30 hover:bg-[#8B263E] hover:text-white transition-all text-xs font-serif shadow-sm flex-shrink-0"
                    >
                      <Heart className="w-3.5 h-3.5 fill-current" />
                      <span>{wish.likes}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
