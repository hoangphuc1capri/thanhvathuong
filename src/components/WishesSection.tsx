import React, { useState, useEffect } from 'react';
import { Wish } from '../types';
import { fetchWishes, sendWish, likeWish } from '../utils/api';
import { Heart, Send, Sparkles } from 'lucide-react';
import { fireWeddingConfetti } from '../utils/confetti';

interface WishesSectionProps {
  initialGuestName?: string;
}

const FAKE_IDS = ['w-1', 'w-2', 'w-3'];
const FAKE_NAMES = ['Bác Ba Hùng', 'Quốc Bảo (Bạn Chú Rể)', 'Thanh Thảo & Minh Trí'];

const isRealWish = (w: Wish): boolean => {
  if (!w || !w.guestName) return false;
  if (FAKE_IDS.includes(w.id)) return false;
  if (FAKE_NAMES.some((name) => w.guestName.trim() === name)) return false;
  return true;
};

export const WishesSection: React.FC<WishesSectionProps> = ({ initialGuestName = '' }) => {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [authorName, setAuthorName] = useState(initialGuestName);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Purge fake wishes from localStorage if any lingering
    try {
      const raw = localStorage.getItem('thanh_thuong_wedding_wishes_v2');
      if (raw) {
        const list = JSON.parse(raw);
        const cleaned = (Array.isArray(list) ? list : []).filter(isRealWish);
        localStorage.setItem('thanh_thuong_wedding_wishes_v2', JSON.stringify(cleaned));
      }
    } catch {
      // ignore
    }

    fetchWishes().then((data) => {
      const realWishes = (Array.isArray(data) ? data : []).filter(isRealWish);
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
      <div className="bg-[#FFFDF8] rounded-2xl p-6 sm:p-10 shadow-lg border border-[#A7AD91]/50">
        
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#596B4F] font-serif font-semibold mb-2">
            Sổ Lưu Bút
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#873442] font-normal">
            Gửi Lời Chúc Phúc
          </h2>
          <div className="w-12 h-[1.5px] bg-[#596B4F]/50 mx-auto mt-3" />
        </div>

        {/* Wish Form */}
        <form onSubmit={handleSendWish} className="space-y-4 mb-8">
          <div>
            <label className="block text-xs font-serif font-semibold text-[#596B4F] uppercase tracking-wider mb-1.5">
              Tên của bạn:
            </label>
            <input
              type="text"
              required
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Ví dụ: Bạn Tuấn, Gia đình Bác Ba..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#A7AD91]/50 focus:outline-none focus:ring-2 focus:ring-[#596B4F] bg-[#E9DCD2]/30 text-sm font-serif text-[#332D2A]"
            />
          </div>

          <div>
            <label className="block text-xs font-serif font-semibold text-[#596B4F] uppercase tracking-wider mb-1.5">
              Lời chúc gửi đến dâu rể:
            </label>
            <textarea
              required
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Nhập lời chúc chân thành của bạn tại đây..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#A7AD91]/50 focus:outline-none focus:ring-2 focus:ring-[#596B4F] bg-[#E9DCD2]/30 text-sm font-serif text-[#332D2A] resize-none"
            />
          </div>

          {/* Quick suggestions */}
          <div className="flex flex-wrap gap-1.5">
            {quickMessages.map((msg, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setContent(msg)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-[#E9DCD2]/50 hover:bg-[#E9DCD2] text-[#332D2A] border border-[#A7AD91]/40 transition-colors font-serif"
              >
                + {msg}
              </button>
            ))}
          </div>

          {/* Nút gửi: Xanh rêu (#596B4F) chữ trắng */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-6 rounded-xl bg-[#596B4F] hover:bg-[#3F4F37] text-[#FFFDF8] font-serif text-sm tracking-wider uppercase font-semibold shadow-md flex items-center justify-center gap-2 transition-all group"
          >
            <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#E9DCD2]" />
            <span>Gửi Lời Chúc Mừng</span>
            <Sparkles className="w-4 h-4 text-[#E9DCD2]" />
          </button>
        </form>

        {/* Wishes List */}
        <div className="pt-6 border-t border-[#A7AD91]/30">
          <h4 className="text-xs uppercase tracking-widest font-serif font-semibold text-[#596B4F] mb-4 text-center">
            {wishes.length > 0 ? `Lời Chúc Từ Người Thân & Bạn Bè (${wishes.length})` : 'Lời Chúc Mừng'}
          </h4>

          {wishes.length === 0 ? (
            <div className="py-8 text-center bg-[#E9DCD2]/30 rounded-xl border border-dashed border-[#A7AD91]/50 p-6">
              <p className="text-sm font-serif italic text-[#332D2A]/70">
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
                    className="p-4 rounded-xl bg-[#E9DCD2]/30 border border-[#A7AD91]/30 flex items-start justify-between gap-3"
                  >
                    <div>
                      <h5 className="font-serif font-bold text-sm text-[#873442]">
                        {wish.guestName}
                      </h5>
                      <p className="text-xs sm:text-sm text-[#332D2A] font-serif mt-1 leading-relaxed">
                        {wish.content}
                      </p>
                      {dateStr && (
                        <span className="text-[10px] text-[#596B4F] font-serif mt-1.5 inline-block font-medium">
                          {dateStr}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => handleLike(wish.id)}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFFDF8] text-[#873442] border border-[#873442]/30 hover:bg-[#873442] hover:text-white transition-all text-xs font-serif shadow-sm flex-shrink-0"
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
