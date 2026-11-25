import React, { useState, useEffect } from 'react';
import { WeddingSide, Guest } from './types';
import { weddingData } from './data/weddingInfo';
import { fetchGuests } from './utils/api';
import { getStoredGuests } from './utils/storage';
import { EnvelopeModal } from './components/EnvelopeModal';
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
import { Mail } from 'lucide-react';

export const App: React.FC = () => {
  const [isAdminView, setIsAdminView] = useState(false);
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  
  const [currentGuest, setCurrentGuest] = useState<Guest | null>(null);
  const [currentSide, setCurrentSide] = useState<WeddingSide>('bride');
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [autoPlayMusic, setAutoPlayMusic] = useState(false);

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

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    setAutoPlayMusic(true);
  };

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
    <div className="min-h-screen bg-cream-paper text-[#332D2A] relative selection:bg-[#596B4F] selection:text-white">
      
      {/* Background Wedding Music Auto-player */}
      <AudioPlayer autoPlayTrigger={autoPlayMusic} />

      {/* Opening Envelope Modal (Shows on initial load with realistic 3D envelope, wax seal & sound trigger) */}
      {!isEnvelopeOpen && (
        <EnvelopeModal
          guestName={currentGuest?.name}
          salutation={currentGuest?.salutation}
          side={currentSide}
          onStartOpen={() => setAutoPlayMusic(true)}
          onOpen={handleOpenEnvelope}
        />
      )}

      {/* Header: Nền Trắng kem (#FFFDF8), tên cô dâu chú rể màu Burgundy (#873442) */}
      <header className="sticky top-0 z-30 bg-[#FFFDF8]/95 backdrop-blur-md border-b border-[#A7AD91]/40 px-3 sm:px-4 py-3 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="text-[#873442] font-serif text-base sm:text-lg shrink-0">囍</span>
            <span className="font-serif text-[#873442] text-[11px] sm:text-base tracking-normal sm:tracking-widest uppercase font-semibold whitespace-nowrap truncate">
              Văn Thanh & Hoài Thương
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setIsEnvelopeOpen(false)}
              className="px-2 sm:px-3 py-1 rounded-full bg-[#E9DCD2]/70 text-[#596B4F] text-[11px] font-serif tracking-wider uppercase border border-[#A7AD91]/50 flex items-center gap-1 hover:bg-[#E9DCD2] transition-colors shrink-0"
              title="Xem lại phong bì thiệp"
            >
              <Mail className="w-3.5 h-3.5 text-[#596B4F]" />
              <span className="hidden sm:inline whitespace-nowrap">Mở Lại Thiệp</span>
            </button>

            <span className="px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-serif tracking-wider uppercase font-semibold bg-[#596B4F] text-[#FFFDF8] whitespace-nowrap shrink-0">
              {isBride ? 'Tiệc Nhà Gái' : 'Tiệc Nhà Trai'}
            </span>
          </div>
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
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#596B4F] font-serif font-semibold mb-2">
            {isBride ? 'Thông Tin Lễ Vu Quy' : 'Thông Tin Lễ Thành Hôn'}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#873442] font-normal">
            Thời Gian & Địa Điểm
          </h2>
          <div className="w-12 h-[1.5px] bg-[#596B4F]/50 mx-auto mt-3" />

          <p className="font-serif italic text-xs sm:text-sm text-[#332D2A]/80 mt-4 max-w-lg mx-auto leading-relaxed px-4">
            “Hạnh phúc trọn vẹn nhất trong ngày vui chính là được đón nhận sự hiện diện, nụ cười và lời chúc phúc từ những người thân thương nhất.”
          </p>
        </div>

        <EventCard event={currentEvent} isPrimary={true} />
      </section>

      {/* Dress Code Section */}
      <DressCodeSection />

      {/* Photo Gallery Section */}
      <GallerySection />

      {/* Real Wishes Section */}
      <WishesSection initialGuestName={currentGuest?.name} />

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default App;
