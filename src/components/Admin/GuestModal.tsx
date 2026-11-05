import React, { useState, useEffect } from 'react';
import { Guest, WeddingSide } from '../../types';
import { generateSlug } from '../../utils/storage';
import { X, Check } from 'lucide-react';

interface GuestModalProps {
  guest?: Guest | null;
  onSave: (guest: Guest) => void;
  onClose: () => void;
}

export const GuestModal: React.FC<GuestModalProps> = ({ guest, onSave, onClose }) => {
  const [name, setName] = useState('');
  const [salutation, setSalutation] = useState('Kính mời');
  const [side, setSide] = useState<WeddingSide>('bride');
  const [group, setGroup] = useState('Họ hàng');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [slug, setSlug] = useState('');

  useEffect(() => {
    if (guest) {
      setName(guest.name);
      setSalutation(guest.salutation);
      setSide(guest.side);
      setGroup(guest.group);
      setPhone(guest.phone || '');
      setNote(guest.note || '');
      setSlug(guest.slug);
    } else {
      setName('');
      setSalutation('Kính mời');
      setSide('bride');
      setGroup('Họ hàng');
      setPhone('');
      setNote('');
      setSlug('');
    }
  }, [guest]);

  const handleNameChange = (val: string) => {
    setName(val);
    if (!guest) {
      setSlug(generateSlug(val));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const finalSlug = slug.trim() || generateSlug(name);

    const savedGuest: Guest = {
      id: guest ? guest.id : `g-${Date.now()}`,
      name: name.trim(),
      salutation,
      side,
      group,
      phone: phone.trim() || undefined,
      note: note.trim() || undefined,
      slug: finalSlug,
      createdAt: guest ? guest.createdAt : Date.now()
    };

    onSave(savedGuest);
  };

  const salutationOptions = ['Kính mời', 'Thân mời', 'Trân trọng kính mời', 'Mời bạn', 'Gửi lời mời'];
  const groupOptions = [
    'Họ hàng Nhà Gái',
    'Họ hàng Nhà Trai',
    'Bạn bè Cô Dâu',
    'Bạn bè Chú Rể',
    'Đồng nghiệp',
    'Láng giềng / Hàng xóm',
    'Khách chung 2 họ'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-lg bg-[#FAF7F2] rounded-3xl shadow-2xl p-6 sm:p-8 border-2 border-vintage-gold/50 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-vintage-gold/30">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-vintage-deepGreen">
              {guest ? 'Chỉnh Sửa Khách Mời' : 'Thêm Khách Mời Mới'}
            </h3>
            <p className="text-xs text-vintage-textMuted mt-0.5">
              Hệ thống sẽ tự động tạo link thiệp riêng & mã QR
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-200/60 text-vintage-textMuted"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-5 text-sm">
          
          {/* Side (Nhà Trai / Nhà Gái) */}
          <div>
            <label className="block text-xs font-bold text-vintage-deepGreen uppercase tracking-wider mb-1.5">
              Khách thuộc phía nào:
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSide('bride')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                  side === 'bride'
                    ? 'bg-vintage-green text-white border-vintage-green shadow-sm'
                    : 'bg-white text-vintage-textMuted border-gray-200 hover:border-vintage-green'
                }`}
              >
                👰 Nhà Gái (12/12)
              </button>
              <button
                type="button"
                onClick={() => setSide('groom')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                  side === 'groom'
                    ? 'bg-vintage-ruby text-white border-vintage-ruby shadow-sm'
                    : 'bg-white text-vintage-textMuted border-gray-200 hover:border-vintage-ruby'
                }`}
              >
                🤵 Nhà Trai (13/12)
              </button>
              <button
                type="button"
                onClick={() => setSide('both')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                  side === 'both'
                    ? 'bg-vintage-gold text-white border-vintage-gold shadow-sm'
                    : 'bg-white text-vintage-textMuted border-gray-200 hover:border-vintage-gold'
                }`}
              >
                ✦ Cả Hai Nhà
              </button>
            </div>
          </div>

          {/* Salutation */}
          <div>
            <label className="block text-xs font-bold text-vintage-deepGreen uppercase tracking-wider mb-1.5">
              Danh xưng (trên thiệp):
            </label>
            <div className="flex flex-wrap gap-1.5">
              {salutationOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSalutation(opt)}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                    salutation === opt
                      ? 'bg-vintage-deepGreen text-white border-vintage-deepGreen font-semibold'
                      : 'bg-white text-vintage-textMuted border-gray-200 hover:bg-vintage-warmBg'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Guest Name */}
          <div>
            <label className="block text-xs font-bold text-vintage-deepGreen uppercase tracking-wider mb-1.5">
              Tên khách mời: *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="Ví dụ: Gia đình Bác Ba, Bạn Tuấn Anh..."
              className="w-full px-4 py-2.5 rounded-xl border border-vintage-gold/40 focus:ring-2 focus:ring-vintage-green bg-white text-sm"
            />
          </div>

          {/* Group */}
          <div>
            <label className="block text-xs font-bold text-vintage-deepGreen uppercase tracking-wider mb-1.5">
              Nhóm khách mời:
            </label>
            <input
              type="text"
              list="groups-list"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              placeholder="Chọn hoặc nhập tên nhóm..."
              className="w-full px-4 py-2.5 rounded-xl border border-vintage-gold/40 focus:ring-2 focus:ring-vintage-green bg-white text-sm"
            />
            <datalist id="groups-list">
              {groupOptions.map((g) => (
                <option key={g} value={g} />
              ))}
            </datalist>
          </div>

          {/* Phone Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-vintage-deepGreen uppercase tracking-wider mb-1.5">
                Số điện thoại (tùy chọn):
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0912..."
                className="w-full px-4 py-2.5 rounded-xl border border-vintage-gold/40 focus:ring-2 focus:ring-vintage-green bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-vintage-deepGreen uppercase tracking-wider mb-1.5">
                Mã định danh URL (Slug):
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="tên-khach"
                className="w-full px-4 py-2.5 rounded-xl border border-vintage-gold/40 focus:ring-2 focus:ring-vintage-green bg-white text-sm"
              />
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="block text-xs font-bold text-vintage-deepGreen uppercase tracking-wider mb-1.5">
              Ghi chú thêm:
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Bàn họ hàng số 1, bạn thân..."
              className="w-full px-4 py-2.5 rounded-xl border border-vintage-gold/40 focus:ring-2 focus:ring-vintage-green bg-white text-sm"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-vintage-gold/30">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-vintage-textMuted hover:bg-gray-200/50 text-xs font-semibold"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-vintage-deepGreen hover:bg-vintage-green text-white text-xs font-semibold shadow-md flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>{guest ? 'Cập Nhật' : 'Thêm Mới'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

