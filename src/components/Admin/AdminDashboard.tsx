import React, { useState, useEffect } from 'react';
import { Guest, WeddingSide } from '../../types';
import { generateZaloMessage, generateInviteUrl } from '../../utils/storage';
import { fetchGuests, saveGuest, deleteGuest } from '../../utils/api';
import { GuestModal } from './GuestModal';
import { QRCodeModal } from './QRCodeModal';
import { 
  Users, UserPlus, Search, Copy, Check, QrCode, ExternalLink, 
  Edit3, Trash2, Download, ArrowLeft, LogOut, Lock, ChevronDown 
} from 'lucide-react';

interface AdminDashboardProps {
  onBackToInvitation: () => void;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBackToInvitation, onLogout }) => {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSide, setFilterSide] = useState<'all' | WeddingSide>('all');
  
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [qrGuest, setQrGuest] = useState<Guest | null>(null);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);

  useEffect(() => {
    fetchGuests().then((data) => setGuests(data));
  }, []);

  const handleSaveGuest = async (guest: Guest) => {
    let updated: Guest[];
    if (editingGuest) {
      updated = guests.map((g) => (g.id === guest.id ? guest : g));
    } else {
      updated = [guest, ...guests];
    }
    setGuests(updated);
    setIsModalOpen(false);
    setEditingGuest(null);
    await saveGuest(guest);
  };

  const handleDeleteGuest = async (id: string, name: string) => {
    if (window.confirm(`Bạn có chắc muốn xóa khách mời "${name}" không?`)) {
      const updated = guests.filter((g) => g.id !== id);
      setGuests(updated);
      await deleteGuest(id);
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

  const handleExportCSV = (targetSide: 'all' | 'bride' | 'groom') => {
    setIsExportMenuOpen(false);

    let targetGuests = guests;
    let fileName = 'Danh_Sach_Tat_Ca_Khach_Moi_Thanh_Thuong.csv';

    if (targetSide === 'bride') {
      targetGuests = guests.filter((g) => g.side === 'bride');
      fileName = 'Danh_Sach_Khach_Moi_Nha_Gai_Thanh_Thuong.csv';
    } else if (targetSide === 'groom') {
      targetGuests = guests.filter((g) => g.side === 'groom');
      fileName = 'Danh_Sach_Khach_Moi_Nha_Trai_Thanh_Thuong.csv';
    }

    const headers = ['STT,Họ và Tên,Danh Xưng,Phía Tiệc,Nhóm Quan Hệ,Số Điện Thoại,Ghi Chú,Đường Dẫn Thiệp Mời'];
    const rows = targetGuests.map((g, index) => {
      const inviteUrl = generateInviteUrl(g);
      const sideText = g.side === 'bride' ? 'Nhà Gái (12/12 - Lâm Đồng)' : 'Nhà Trai (13/12 - Khánh Hòa)';
      return `"${index + 1}","${g.name}","${g.salutation}","${sideText}","${g.group}","${g.phone || ''}","${g.note || ''}","${inviteUrl}"`;
    });

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', fileName);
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
              title="Xem thiệp cưới Nhà Gái"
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
            
            {/* Export Dropdown with 2 Sides / All Options */}
            <div className="relative">
              <button
                onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
                className="py-2.5 px-3.5 rounded-xl bg-white border border-[#A7AD91]/50 text-[#332D2A] hover:bg-[#E9DCD2]/30 text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
                title="Tùy chọn xuất file danh sách khách mời"
              >
                <Download className="w-4 h-4 text-[#596B4F]" />
                <span>Xuất Excel/CSV</span>
                <ChevronDown className={`w-3.5 h-3.5 text-[#596B4F] transition-transform ${isExportMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isExportMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsExportMenuOpen(false)} 
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-[#FFFDF8] rounded-xl shadow-xl border border-[#A7AD91]/50 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-3 py-1.5 border-b border-[#A7AD91]/20">
                      <p className="text-[10px] uppercase font-bold tracking-wider text-[#596B4F]">
                        Chọn danh sách xuất file
                      </p>
                    </div>

                    <button
                      onClick={() => handleExportCSV('bride')}
                      className="w-full px-3.5 py-2.5 text-left text-xs font-medium text-[#332D2A] hover:bg-[#E9DCD2]/50 flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">🌸</span>
                        <div>
                          <span className="font-semibold text-[#873442]">Khách Nhà Gái</span>
                          <p className="text-[10px] text-[#332D2A]/60">Vu Quy 12/12 • Lâm Đồng</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#873442]/10 text-[#873442]">
                        {brideCount}
                      </span>
                    </button>

                    <button
                      onClick={() => handleExportCSV('groom')}
                      className="w-full px-3.5 py-2.5 text-left text-xs font-medium text-[#332D2A] hover:bg-[#E9DCD2]/50 flex items-center justify-between transition-colors border-t border-[#A7AD91]/15"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">🤵</span>
                        <div>
                          <span className="font-semibold text-[#596B4F]">Khách Nhà Trai</span>
                          <p className="text-[10px] text-[#332D2A]/60">Thành Hôn 13/12 • Khánh Hòa</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#596B4F]/10 text-[#596B4F]">
                        {groomCount}
                      </span>
                    </button>

                    <button
                      onClick={() => handleExportCSV('all')}
                      className="w-full px-3.5 py-2.5 text-left text-xs font-medium text-[#332D2A] hover:bg-[#E9DCD2]/50 flex items-center justify-between transition-colors border-t border-[#A7AD91]/20"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">📋</span>
                        <div>
                          <span className="font-semibold text-[#332D2A]">Tất Cả Khách Mời</span>
                          <p className="text-[10px] text-[#332D2A]/60">Tổng hợp cả 2 họ</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#596B4F] text-white">
                        {totalCount}
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={() => {
                setEditingGuest(null);
                setIsModalOpen(true);
              }}
              className="py-2.5 px-4 rounded-xl bg-[#596B4F] hover:bg-[#3F4F37] text-white text-xs font-semibold flex items-center gap-1.5 shadow-md transition-colors"
            >
              <UserPlus className="w-4 h-4 text-[#E9DCD2]" />
              <span>Thêm Khách Mới</span>
            </button>

            <button
              onClick={onLogout}
              className="p-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-semibold transition-colors"
              title="Đăng xuất khỏi trang quản trị"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-card-soft border border-vintage-gold/30">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-vintage-textMuted font-medium">Tổng Khách Mời</span>
              <Users className="w-4 h-4 text-vintage-deepGreen" />
            </div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-vintage-deepGreen mt-2">
              {totalCount}
            </p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-card-soft border border-vintage-green/30">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-vintage-green font-medium">Khách Tiệc Nhà Gái (12/12)</span>
              <span className="text-xs">👰</span>
            </div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-vintage-green mt-2">
              {brideCount}
            </p>
            <p className="text-[11px] text-vintage-textMuted mt-1">165 Đà Giang, Tà Hine, Lâm Đồng</p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-card-soft border border-vintage-ruby/30">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-vintage-ruby font-medium">Khách Tiệc Nhà Trai (13/12)</span>
              <span className="text-xs">🤵</span>
            </div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-vintage-ruby mt-2">
              {groomCount}
            </p>
            <p className="text-[11px] text-vintage-textMuted mt-1">Tư Gia Nhà Trai, Lâm Sơn, Khánh Hòa</p>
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

          <div className="flex items-center gap-2 w-full sm:w-auto">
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
                  <th className="py-3.5 px-4 font-bold text-center">Gửi Mời & Link Riêng</th>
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
                          {guest.side === 'bride' ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-vintage-green/10 text-vintage-green border border-vintage-green/20">
                              👰 Nhà Gái (12/12)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-vintage-ruby/10 text-vintage-ruby border border-vintage-ruby/20">
                              🤵 Nhà Trai (13/12)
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
