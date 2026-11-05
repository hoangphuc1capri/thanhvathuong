import React, { useState } from 'react';
import { Lock, ArrowRight, ArrowLeft, KeyRound, AlertCircle } from 'lucide-react';

interface AdminLoginProps {
  onSuccess: () => void;
  onBackToHome: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess, onBackToHome }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'thanhvathuong123') {
      sessionStorage.setItem('thanhvathuong_admin_auth', 'true');
      onSuccess();
    } else {
      setError(true);
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-vintage-gold/40 p-8 sm:p-10 text-center relative overflow-hidden">
        
        {/* Decorative Top Accent */}
        <div className="h-2 bg-gradient-to-r from-vintage-green via-vintage-gold to-vintage-ruby -mx-10 -mt-10 mb-8" />

        {/* Lock Icon */}
        <div className="w-16 h-16 rounded-full bg-vintage-warmBg border-2 border-vintage-gold flex items-center justify-center mx-auto mb-4 text-vintage-deepGreen shadow-sm">
          <Lock className="w-8 h-8 text-vintage-gold" />
        </div>

        <div className="flex items-center justify-center gap-2 mb-1">
          <span className="text-vintage-ruby font-serif text-lg">囍</span>
          <span className="text-xs uppercase tracking-widest text-vintage-gold font-bold">
            Trang Quản Trị
          </span>
          <span className="text-vintage-ruby font-serif text-lg">囍</span>
        </div>

        <h2 className="font-serif text-2xl font-bold text-vintage-deepGreen mb-1">
          Võ Văn Thanh & Hoài Thương
        </h2>
        <p className="text-xs text-vintage-textMuted mb-6 italic">
          Vui lòng nhập mật khẩu quản lý thiệp mời để tiếp tục
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <KeyRound className="w-4 h-4 text-vintage-textMuted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              autoFocus
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(false);
              }}
              placeholder="Nhập mật khẩu..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-vintage-gold/40 focus:outline-none focus:ring-2 focus:ring-vintage-green text-sm bg-vintage-warmBg/50 text-vintage-deepGreen font-mono"
            />
          </div>

          {error && (
            <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200 text-left animate-shake">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>Mật khẩu không chính xác. Vui lòng thử lại!</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-vintage-deepGreen hover:bg-vintage-green text-white text-sm font-semibold shadow-md flex items-center justify-center gap-2 transition-all group"
          >
            <span>Đăng Nhập Quản Trị</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-vintage-textMuted">
          <button
            onClick={onBackToHome}
            className="hover:text-vintage-deepGreen flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Quay lại thiệp cưới</span>
          </button>
          <span className="text-[11px] text-gray-400">Bảo mật nội bộ</span>
        </div>

      </div>
    </div>
  );
};

