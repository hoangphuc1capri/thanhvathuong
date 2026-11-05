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
      // First try local cache synchronously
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

      // Then fetch latest from Neon DB to ensure sync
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
    <div className="min-h-screen bg-[#FDFBF7] text-vintage-textMain relative vintage-pattern selection:bg-vintage-green selection:text-white">
      
      {/* Audio player */}
      <AudioPlayer autoPlayTrigger={autoPlayMusic} />

      {/* Opening Envelope Modal (shows first if guest link provided and envelope not opened yet) */}
      {!isEnvelopeOpen && currentGuest && (
        <EnvelopeModal
          guestName={currentGuest.name}
          salutation={currentGuest.salutation}
          side={currentSide}
          onOpen={handleOpenEnvelope}
        />
      )}

      {/* Floating Header Bar (No admin button for normal visitors) */}
      <header className="sticky top-0 z-30 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-vintage-gold/30 px-4 py-2.5 shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-vintage-ruby font-serif text-lg">囍</span>
            <span className="font-serif font-bold text-vintage-deepGreen text-sm sm:text-base tracking-wide">
              Võ Văn Thanh & Phùng Thị Hoài Thương
            </span>
          </div>

          <div className="flex items-center gap-2">
            {currentGuest && (
              <button
                onClick={() => setIsEnvelopeOpen(false)}
                className="px-3 py-1.5 rounded-full bg-white border border-vintage-gold/40 text-[11px] font-semibold text-vintage-deepGreen hover:bg-vintage-warmBg flex items-center gap-1 shadow-sm transition-colors"
                title="Mở lại phong bì thiệp"
              >
                <Mail className="w-3.5 h-3.5 text-vintage-gold" />
                <span className="hidden sm:inline">Mở Lại Phong Bì</span>
              </button>
            )}
            
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
              isBride ? 'bg-vintage-green/10 text-vintage-green border-vintage-green/30' : 'bg-vintage-ruby/10 text-vintage-ruby border-vintage-ruby/30'
            }`}>
              {isBride ? 'Tiệc Nhà Gái' : 'Tiệc Nhà Trai'}
            </span>
          </div>
        </div>
      </header>

      {/* Hero Section (Dedicated to this side only) */}
      <HeroSection
        guestName={currentGuest?.name}
        salutation={currentGuest?.salutation}
        side={currentSide}
      />

      {/* Family Section (Highlighting this host family) */}
      <FamilySection side={currentSide} />

      {/* Dedicated Event Details (Only this event - absolutely separated) */}
      <section className="py-12 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[1px] w-8 bg-vintage-gold/60" />
            <p className="text-xs uppercase tracking-[0.25em] text-vintage-gold font-semibold">
              {isBride ? 'Thông Tin Lễ Vu Quy' : 'Thông Tin Lễ Thành Hôn'}
            </p>
            <span className="h-[1px] w-8 bg-vintage-gold/60" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-vintage-deepGreen font-bold">
            Thời Gian & Địa Điểm Tổ Chức
          </h2>
          <p className="text-xs sm:text-sm text-vintage-textMuted mt-2 italic max-w-md mx-auto">
            Sự hiện diện của quý khách là niềm vinh hạnh to lớn cho gia đình chúng em!
          </p>
        </div>

        {/* Single Dedicated Event Card */}
        <EventCard event={currentEvent} isPrimary={true} />
      </section>

      {/* Dress Code Section */}
      <DressCodeSection />

      {/* Photo Gallery Section */}
      <GallerySection />

      {/* Wishes Section */}
      <WishesSection initialGuestName={currentGuest?.name} />

      {/* Footer (No admin button) */}
      <Footer />

    </div>
  );
};

export default App;
