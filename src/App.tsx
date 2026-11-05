import React, { useState, useEffect } from 'react';
import { WeddingSide, Guest } from './types';
import { weddingData } from './data/weddingInfo';
import { fetchGuests } from './utils/api';
import { getStoredGuests } from './utils/storage';
import { AudioPlayer } from './components/AudioPlayer';
import { HeroSection } from './components/HeroSection';
import { FamilySection } from './components/FamilySection';
import { EventCard } from './components/EventCard';
import { DressCodeSection } from './components/DressCodeSection';
import { GallerySection } from './components/GallerySection';
import { WishesSection } from './components/WishesSection';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { AdminLogin } from './components/Admin/AdminLogin';

export const App: React.FC = () => {
  const [isAdminView, setIsAdminView] = useState(false);
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  
  const [currentGuest, setCurrentGuest] = useState<Guest | null>(null);
  const [currentSide, setCurrentSide] = useState<WeddingSide>('bride');

  // Check URL pathname, hash, and search params
  useEffect(() => {
    const pathname = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const params = new URLSearchParams(window.location.search);

    // 1. Admin route detection: /admin or #admin or ?admin=true
    if (pathname.includes('/admin') || hash === '#admin' || params.get('admin') === 'true') {
      setIsAdminView(true);
      const isAuth = sessionStorage.getItem('thanhvathuong_admin_auth') === 'true';
      setIsAdminAuth(isAuth);
      return;
    }

    // 2. Side detection from path: /nha-trai or /nha-gai
    let side: WeddingSide = 'bride';
    if (pathname.includes('/nha-trai') || params.get('side') === 'groom') {
      side = 'groom';
    } else if (pathname.includes('/nha-gai') || params.get('side') === 'bride') {
      side = 'bride';
    }

    // 3. Guest detection from ?to=slug
    const toSlug = params.get('to');
    if (toSlug) {
      const localGuests = getStoredGuests();
      const localFound = localGuests.find((g) => g.slug === toSlug);
      if (localFound) {
        setCurrentGuest(localFound);
        side = localFound.side;
        setCurrentSide(side);
      } else {
        const displayName = decodeURIComponent(toSlug).replace(/-/g, ' ');
        setCurrentGuest({
          id: 'temp',
          name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
          salutation: 'Thân mời',
          side,
          group: 'Khách quý',
          slug: toSlug,
          createdAt: Date.now()
        });
      }

      // Sync with Neon DB
      fetchGuests().then((dbGuests) => {
        const dbFound = dbGuests.find((g) => g.slug === toSlug);
        if (dbFound) {
          setCurrentGuest(dbFound);
          setCurrentSide(dbFound.side);
        }
      });
    }

    setCurrentSide(side);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('thanhvathuong_admin_auth');
    setIsAdminAuth(false);
    setIsAdminView(false);
    window.location.href = '/';
  };

  // Render Admin Screen
  if (isAdminView) {
    if (!isAdminAuth) {
      return (
        <AdminLogin
          onSuccess={() => setIsAdminAuth(true)}
          onBackToHome={() => {
            setIsAdminView(false);
            window.location.href = '/';
          }}
        />
      );
    }
    return (
      <AdminDashboard
        onBackToInvitation={() => {
          setIsAdminView(false);
          window.location.href = currentSide === 'groom' ? '/nha-trai' : '/nha-gai';
        }}
        onLogout={handleLogout}
      />
    );
  }

  const currentEvent = currentSide === 'groom' ? weddingData.events.groom : weddingData.events.bride;
  const isBride = currentSide === 'bride';

  return (
    <div className="min-h-screen vintage-paper text-[#2D2825] relative selection:bg-[#2A4436] selection:text-white">
      
      {/* Background Wedding Music Auto-player */}
      <AudioPlayer />

      {/* Elegant Header */}
      <header className="sticky top-0 z-30 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#C49E58]/30 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[#8B263E] font-serif text-lg">囍</span>
            <span className="font-serif text-[#1E3327] text-sm sm:text-base tracking-widest uppercase">
              Võ Văn Thanh & Hoài Thương
            </span>
          </div>

          <span className={`px-3 py-0.5 rounded-full text-[11px] font-serif tracking-wider uppercase border ${
            isBride 
              ? 'bg-[#2A4436]/10 text-[#2A4436] border-[#2A4436]/30' 
              : 'bg-[#8B263E]/10 text-[#8B263E] border-[#8B263E]/30'
          }`}>
            {isBride ? 'Tiệc Nhà Gái' : 'Tiệc Nhà Trai'}
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection
        guestName={currentGuest?.name}
        salutation={currentGuest?.salutation}
        side={currentSide}
      />

      {/* Family Section */}
      <FamilySection side={currentSide} />

      {/* Dedicated Event Details */}
      <section className="py-14 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#A88438] font-serif font-semibold mb-2">
            {isBride ? 'Thông Tin Lễ Vu Quy' : 'Thông Tin Lễ Thành Hôn'}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1E3327] font-normal">
            Thời Gian & Địa Điểm
          </h2>
          <div className="w-12 h-[1px] bg-[#C49E58]/50 mx-auto mt-3" />

          <p className="font-serif italic text-xs sm:text-sm text-[#6B635B] mt-4 max-w-lg mx-auto leading-relaxed px-4">
            “Hạnh phúc trọn vẹn nhất trong ngày vui chính là được đón nhận sự hiện diện, nụ cười và lời chúc phúc từ những người thân thương nhất.”
          </p>
        </div>

        <EventCard event={currentEvent} isPrimary={true} />
      </section>

      {/* Dress Code Section */}
      <DressCodeSection />

      {/* Photo Gallery Section */}
      <GallerySection />

      {/* Real Wishes Section (No Mock Wishes) */}
      <WishesSection initialGuestName={currentGuest?.name} />

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default App;
