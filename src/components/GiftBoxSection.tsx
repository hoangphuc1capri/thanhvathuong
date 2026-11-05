import React, { useState } from 'react';
import { weddingData } from '../data/weddingInfo';
import { Gift, Copy, Check, QrCode, Heart } from 'lucide-react';

export const GiftBoxSection: React.FC = () => {
  const { groom, bride } = weddingData.couple;
  const [activeTab, setActiveTab] = useState<'groom' | 'bride'>('groom');
  const [copied, setCopied] = useState<string | null>(null);

  const activeAccount = activeTab === 'groom' ? groom.bankAccount : bride.bankAccount;
  const activePersonName = activeTab === 'groom' ? groom.name : bride.name;

  const qrUrl = `https://img.vietqr.io/image/${activeAccount.bankCode}-${activeAccount.accountNumber}-compact2.png?addInfo=${encodeURIComponent(activeAccount.note)}&accountName=${encodeURIComponent(activeAccount.ownerName)}`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2500);
  };

  return (
    <section className="py-14 px-4 max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-card-soft border border-vintage-gold/40 text-center relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <Gift className="w-4 h-4 text-vintage-gold" />
          <p className="text-xs uppercase tracking-[0.25em] text-vintage-gold font-semibold">
            Hộp Mừng Cưới
          </p>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl text-vintage-deepGreen font-bold mb-3">
          Gửi Chúc Phúc Từ Xa
        </h2>

        <p className="text-xs sm:text-sm text-vintage-textMuted max-w-md mx-auto mb-6 leading-relaxed italic">
          Sự hiện diện và lời chúc phúc của quý khách là món quà quý giá nhất dành cho chúng mình. Dành cho những ai ở xa không thể tham dự:
        </p>

        {/* Tab Switcher */}
        <div className="flex p-1.5 rounded-full bg-vintage-warmBg max-w-xs mx-auto mb-6 border border-vintage-gold/30">
          <button
            onClick={() => setActiveTab('groom')}
            className={`flex-1 py-2 px-3 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'groom'
                ? 'bg-vintage-deepGreen text-white shadow-sm'
                : 'text-vintage-textMuted hover:text-vintage-deepGreen'
            }`}
          >
            🤵 Chú Rể ({groom.shortName})
          </button>
          <button
            onClick={() => setActiveTab('bride')}
            className={`flex-1 py-2 px-3 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'bride'
                ? 'bg-vintage-ruby text-white shadow-sm'
                : 'text-vintage-textMuted hover:text-vintage-ruby'
            }`}
          >
            👰 Cô Dâu ({bride.shortName})
          </button>
        </div>

        {/* QR Code and Account Info Card */}
        <div className="p-6 rounded-2xl bg-vintage-warmBg/70 border border-vintage-gold/30 max-w-md mx-auto space-y-4">
          
          {/* VietQR Image Container */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-vintage-gold/20 inline-block mx-auto">
            <img
              src={qrUrl}
              alt={`Mã QR mừng cưới ${activePersonName}`}
              className="w-48 h-auto object-contain mx-auto rounded-lg"
              loading="lazy"
            />
            <p className="text-[11px] text-vintage-textMuted mt-2 flex items-center justify-center gap-1">
              <QrCode className="w-3.5 h-3.5 text-vintage-gold" />
              Quét mã VietQR bằng app ngân hàng bất kỳ
            </p>
          </div>

          {/* Details breakdown */}
          <div className="text-left bg-white p-4 rounded-xl border border-vintage-gold/20 space-y-2 text-xs sm:text-sm">
            <div className="flex justify-between items-center py-1 border-b border-gray-100">
              <span className="text-vintage-textMuted">Ngân hàng:</span>
              <span className="font-bold text-vintage-deepGreen">{activeAccount.bankName}</span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-gray-100">
              <span className="text-vintage-textMuted">Chủ tài khoản:</span>
              <span className="font-bold text-vintage-deepGreen uppercase">{activeAccount.ownerName}</span>
            </div>

            <div className="flex justify-between items-center py-1">
              <span className="text-vintage-textMuted">Số tài khoản:</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-base text-vintage-ruby">
                  {activeAccount.accountNumber}
                </span>
                <button
                  onClick={() => copyToClipboard(activeAccount.accountNumber)}
                  className={`p-1.5 rounded-md text-xs flex items-center gap-1 transition-colors ${
                    copied === activeAccount.accountNumber
                      ? 'bg-green-100 text-green-700 font-bold'
                      : 'bg-vintage-warmBg hover:bg-vintage-gold/20 text-vintage-deepGreen'
                  }`}
                  title="Sao chép số tài khoản"
                >
                  {copied === activeAccount.accountNumber ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Đã chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Sao chép</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

