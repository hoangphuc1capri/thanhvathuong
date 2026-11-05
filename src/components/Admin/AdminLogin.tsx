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
    <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-[#A7AD91]/50 p-8 sm:p-10 text-center relative overflow-hidden">
        
        {/* Decorative Top Accent: Xanh Rêu, Champagne, Burgundy */}
        <div className="h-2.5 bg-gradient-to-r from-[#3F4F37] via-[#596B4F] via-[#E9DCD2] to-[#873442] -mx-10 -mt-10 mb-8" />

        {/* Lock Icon */}
        <div className="w-16 h-16 rounded-full bg-[#E9DCD2]/50 border-2 border-[#596B4F] flex items-center justify-center mx-auto mb-4 text-[#596B4F] shadow-sm">
          <Lock className="w-8 h-8 text-[#596B4F]" />
        </div>

        <div className="flex items-center justify-center gap-2 mb-1">
          <span className="text-[#873442] font-serif text-lg">囍</span>
          <span className="text-xs uppercase tracking-widest text-[#596B4F] font-bold">
            Trang Quản Trị
          </span>
          <span className="text-[#873442] font-serif text-lg">囍</span>
        </div>

        <h2 className="font-serif text-2xl font-bold text-[#873442] mb-1">
          Võ Văn Thanh & Hoài Thương
        </h2>
        <p className="text-xs text-[#332D2A]/70 mb-6 italic">
          Vui lòng nhập mật khẩu quản lý thiệp mời để tiếp tục
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <KeyRound className="w-4 h-4 text-[#596B4F] absolute left-3.5 top-1/2 -translate-y-1/2" />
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
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#A7AD91]/60 focus:outline-none focus:ring-2 focus:ring-[#596B4F] text-sm bg-[#FFFDF8] text-[#332D2A] font-mono"
            />
          </div>

          {error && (
            <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200 text-left">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>Mật khẩu không chính xác. Vui lòng thử lại!</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#596B4F] hover:bg-[#3F4F37] text-[#FFFDF8] text-sm font-semibold shadow-md flex items-center justify-center gap-2 transition-all group"
          >
            <span>Đăng Nhập Quản Trị</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-[#332D2A]/60">
          <button
            onClick={onBackToHome}
            className="hover:text-[#596B4F] flex items-center gap-1 font-medium"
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
