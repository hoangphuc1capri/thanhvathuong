import React, { useState, useEffect } from 'react';
import { Guest, WeddingSide } from '../../types';
import { getStoredGuests, saveStoredGuests, generateZaloMessage, generateInviteUrl } from '../../utils/storage';
import { GuestModal } from './GuestModal';
import { QRCodeModal } from './QRCodeModal';
import { 
  Users, UserPlus, Search, Copy, Check, QrCode, ExternalLink, 
  Edit3, Trash2, Download, ArrowLeft, Heart, Sparkles 
} from 'lucide-react';

interface AdminDashboardProps {
  onBackToInvitation: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBackToInvitation }) => {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSide, setFilterSide] = useState<'all' | WeddingSide>('all');
  
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [qrGuest, setQrGuest] = useState<Guest | null>(null);

  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setGuests(getStoredGuests());
  }, []);

  const handleSaveGuest = (guest: Guest) => {
    let updated: Guest[];
    if (editingGuest) {
      updated = guests.map((g) => (g.id === guest.id ? guest : g));
    } else {
      updated = [guest, ...guests];
    }
    setGuests(updated);
    saveStoredGuests(updated);
    setIsModalOpen(false);
    setEditingGuest(null);
  };

  const handleDeleteGuest = (id: string, name: string) => {
    if (window.confirm(`Bạn có chắc muốn xóa khách mời "${name}" không?`)) {
      const updated = guests.filter((g) => g.id !== id);
      setGuests(updated);
      saveStoredGuests(updated);
    }
  };

  const copyZaloText = (guest: Guest) => {
    const text = generateZaloMessage(guest);
    navigator.clipboard.writeText(text);
    setCopiedId(guest.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Filter logic
  const filteredGuests = guests.filter((g) => {
    const matchSide = filterSide === 'all' || g.side === filterSide;
    const matchQuery = 
      g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.group.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (g.phone && g.phone.includes(searchQuery));
    return matchSide && matchQuery;
  });

  // KPI stats
  const totalCount = guests.length;
  const brideCount = guests.filter((g) => g.side === 'bride').length;
  const groomCount = guests.filter((g) => g.side === 'groom').length;
  const bothCount = guests.filter((g) => g.side === 'both').length;

  const exportCSV = () => {
    const headers = ['ID,Tên Khách Mời,Danh Xưng,Phía,Nhóm,Số Điện Thoại,Ghi Chú,Link Thiệp'];
    const rows = guests.map((g) => {
      const inviteUrl = generateInviteUrl(g);
      const sideText = g.side === 'bride' ? 'Nhà Gái' : g.side === 'groom' ? 'Nhà Trai' : 'Cả Hai';
      return `"${g.id}","${g.name}","${g.salutation}","${sideText}","${g.group}","${g.phone || ''}","${g.note || ''}","${inviteUrl}"`;
    });
    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Danh_Sach_Khach_Moi_Thanh_Thuong.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2D2825] p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-vintage-gold/30">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToInvitation}
              className="p-2.5 rounded-full bg-white border border-vintage-gold/40 text-vintage-deepGreen hover:bg-vintage-warmBg transition-colors shadow-sm"
              title="Quay lại xem thiệp cưới"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-vintage-deepGreen">
                  Quản Lý Thiệp Cưới & Khách Mời
                </h1>
                <span className="text-vintage-ruby font-serif text-lg">囍</span>
              </div>
              <p className="text-xs text-vintage-textMuted">
                Võ Văn Thanh & Phùng Thị Hoài Thương ✦ 12 & 13.12.2026
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportCSV}
              className="py-2.5 px-4 rounded-xl bg-white border border-vintage-gold/50 text-vintage-deepGreen hover:bg-vintage-warmBg text-xs font-semibold flex items-center gap-1.5 shadow-sm"
            >
              <Download className="w-4 h-4 text-vintage-gold" />
              <span>Xuất File Excel/CSV</span>
            </button>

            <button
              onClick={() => {
                setEditingGuest(null);
                setIsModalOpen(true);
              }}
              className="py-2.5 px-4 rounded-xl bg-vintage-deepGreen hover:bg-vintage-green text-white text-xs font-semibold flex items-center gap-1.5 shadow-md"
            >
              <UserPlus className="w-4 h-4 text-vintage-goldLight" />
              <span>Thêm Khách Mời Mới</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-card-soft border border-vintage-gold/30">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-vintage-textMuted font-medium">Tổng Khách</span>
              <Users className="w-4 h-4 text-vintage-deepGreen" />
            </div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-vintage-deepGreen mt-2">
              {totalCount}
            </p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-card-soft border border-vintage-green/30">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-vintage-green font-medium">Nhà Gái (12/12)</span>
              <span className="text-xs">👰</span>
            </div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-vintage-green mt-2">
              {brideCount}
            </p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-card-soft border border-vintage-ruby/30">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-vintage-ruby font-medium">Nhà Trai (13/12)</span>
              <span className="text-xs">🤵</span>
            </div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-vintage-ruby mt-2">
              {groomCount}
            </p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-card-soft border border-vintage-gold/30">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-vintage-gold font-medium">Khách Cả Hai Nhà</span>
              <Sparkles className="w-4 h-4 text-vintage-gold" />
            </div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-vintage-gold mt-2">
              {bothCount}
            </p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white p-4 rounded-2xl shadow-card-soft border border-vintage-gold/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-vintage-textMuted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên, nhóm, số điện thoại..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-vintage-gold/30 focus:outline-none focus:ring-2 focus:ring-vintage-green text-xs sm:text-sm bg-vintage-warmBg/40"
            />
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setFilterSide('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                filterSide === 'all'
                  ? 'bg-vintage-deepGreen text-white'
                  : 'bg-vintage-warmBg text-vintage-textMuted hover:bg-gray-200'
              }`}
            >
              Tất cả ({totalCount})
            </button>
            <button
              onClick={() => setFilterSide('bride')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                filterSide === 'bride'
                  ? 'bg-vintage-green text-white'
                  : 'bg-vintage-warmBg text-vintage-textMuted hover:bg-gray-200'
              }`}
            >
              👰 Nhà Gái ({brideCount})
            </button>
            <button
              onClick={() => setFilterSide('groom')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                filterSide === 'groom'
                  ? 'bg-vintage-ruby text-white'
                  : 'bg-vintage-warmBg text-vintage-textMuted hover:bg-gray-200'
              }`}
            >
              🤵 Nhà Trai ({groomCount})
            </button>
            <button
              onClick={() => setFilterSide('both')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                filterSide === 'both'
                  ? 'bg-vintage-gold text-white'
                  : 'bg-vintage-warmBg text-vintage-textMuted hover:bg-gray-200'
              }`}
            >
              Cả hai ({bothCount})
            </button>
          </div>
        </div>

        {/* Guest List Table */}
        <div className="bg-white rounded-2xl shadow-card-soft border border-vintage-gold/30 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-vintage-warmBg/80 text-vintage-deepGreen border-b border-vintage-gold/20 font-serif">
                <tr>
                  <th className="py-3.5 px-4 font-bold">Khách Mời</th>
                  <th className="py-3.5 px-4 font-bold">Phía Tiệc</th>
                  <th className="py-3.5 px-4 font-bold">Nhóm</th>
                  <th className="py-3.5 px-4 font-bold">Số ĐT</th>
                  <th className="py-3.5 px-4 font-bold text-center">Gửi Mời & Link</th>
                  <th className="py-3.5 px-4 font-bold text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredGuests.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-vintage-textMuted italic">
                      Không tìm thấy khách mời nào phù hợp.
                    </td>
                  </tr>
                ) : (
                  filteredGuests.map((guest) => {
                    const inviteUrl = generateInviteUrl(guest);
                    const isCopied = copiedId === guest.id;

                    return (
                      <tr key={guest.id} className="hover:bg-[#FAF7F2]/80 transition-colors">
                        <td className="py-3.5 px-4">
                          <div>
                            <span className="text-[11px] text-vintage-textMuted uppercase">
                              {guest.salutation}
                            </span>
                            <p className="font-serif font-bold text-vintage-deepGreen text-sm sm:text-base">
                              {guest.name}
                            </p>
                            {guest.note && (
                              <p className="text-[11px] text-vintage-textMuted italic mt-0.5">
                                {guest.note}
                              </p>
                            )}
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          {guest.side === 'bride' && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-vintage-green/10 text-vintage-green border border-vintage-green/20">
                              👰 Nhà Gái (12/12)
                            </span>
                          )}
                          {guest.side === 'groom' && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-vintage-ruby/10 text-vintage-ruby border border-vintage-ruby/20">
                              🤵 Nhà Trai (13/12)
                            </span>
                          )}
                          {guest.side === 'both' && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-vintage-gold/15 text-vintage-gold border border-vintage-gold/30">
                              ✦ Cả Hai Nhà
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-4 text-vintage-textMuted">
                          {guest.group}
                        </td>

                        <td className="py-3.5 px-4 font-mono text-xs text-vintage-textMuted">
                          {guest.phone || '—'}
                        </td>

                        <td className="py-3.5 px-4 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            {/* Copy Zalo Message */}
                            <button
                              onClick={() => copyZaloText(guest)}
                              className={`py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                                isCopied
                                  ? 'bg-green-600 text-white'
                                  : 'bg-vintage-warmBg hover:bg-vintage-gold/20 text-vintage-deepGreen border border-vintage-gold/40'
                              }`}
                              title="Sao chép toàn bộ tin nhắn Zalo kèm link riêng"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Đã Chép!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5 text-vintage-ruby" />
                                  <span>Copy Tin Nhắn Zalo</span>
                                </>
                              )}
                            </button>

                            {/* View QR Code */}
                            <button
                              onClick={() => setQrGuest(guest)}
                              className="p-1.5 rounded-lg bg-vintage-warmBg hover:bg-vintage-gold/20 text-vintage-deepGreen border border-vintage-gold/40"
                              title="Xem và tải ảnh mã QR"
                            >
                              <QrCode className="w-4 h-4" />
                            </button>

                            {/* Open Invite */}
                            <a
                              href={inviteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg bg-vintage-warmBg hover:bg-vintage-gold/20 text-vintage-deepGreen border border-vintage-gold/40"
                              title="Mở xem thiệp của khách này"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => {
                                setEditingGuest(guest);
                                setIsModalOpen(true);
                              }}
                              className="p-1.5 rounded-lg text-vintage-textMuted hover:text-vintage-deepGreen hover:bg-gray-100"
                              title="Chỉnh sửa thông tin"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteGuest(guest.id, guest.name)}
                              className="p-1.5 rounded-lg text-vintage-textMuted hover:text-vintage-ruby hover:bg-red-50"
                              title="Xóa khách mời"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Guest Modal */}
      {isModalOpen && (
        <GuestModal
          guest={editingGuest}
          onSave={handleSaveGuest}
          onClose={() => {
            setIsModalOpen(false);
            setEditingGuest(null);
          }}
        />
      )}

      {/* QR Code Modal */}
      {qrGuest && (
        <QRCodeModal
          guest={qrGuest}
          onClose={() => setQrGuest(null)}
        />
      )}
    </div>
  );
};

