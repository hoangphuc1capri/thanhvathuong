import React, { useState, useEffect } from 'react';
import { WeddingSide, Guest } from './types';
import { weddingData } from './data/weddingInfo';
import { getStoredGuests } from './utils/storage';
import { EnvelopeModal } from './components/EnvelopeModal';
import { AudioPlayer } from './components/AudioPlayer';
import { HeroSection } from './components/HeroSection';
import { FamilySection } from './components/FamilySection';
import { EventCard } from './components/EventCard';
import { DressCodeSection } from './components/DressCodeSection';
import { GallerySection } from './components/GallerySection';
import { GiftBoxSection } from './components/GiftBoxSection';
import { WishesSection } from './components/WishesSection';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { Settings, Mail, Heart, Sparkles } from 'lucide-react';

export const App: React.FC = () => {
  const [isAdminView, setIsAdminView] = useState(false);
  const [currentGuest, setCurrentGuest] = useState<Guest | null>(null);
  const [currentSide, setCurrentSide] = useState<WeddingSide>('bride');
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [autoPlayMusic, setAutoPlayMusic] = useState(false);

  // Parse URL query params or hash on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash;

    if (params.get('admin') === 'true' || hash === '#admin') {
      setIsAdminView(true);
      return;
    }

    const toSlug = params.get('to');
    const sideParam = params.get('side') as WeddingSide | null;

    const storedGuests = getStoredGuests();
    if (toSlug) {
      const found = storedGuests.find((g) => g.slug === toSlug);
      if (found) {
        setCurrentGuest(found);
        setCurrentSide(found.side);
      } else {
        // Fallback: create dynamic guest display from slug
        const displayName = decodeURIComponent(toSlug).replace(/-/g, ' ');
        setCurrentGuest({
          id: 'temp',
          name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
          salutation: 'Thân mời',
          side: sideParam || 'bride',
          group: 'Khách quý',
          slug: toSlug,
          createdAt: Date.now()
        });
        if (sideParam) setCurrentSide(sideParam);
      }
    } else if (sideParam) {
      setCurrentSide(sideParam);
    }
  }, []);

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    setAutoPlayMusic(true);
  };

  if (isAdminView) {
    return <AdminDashboard onBackToInvitation={() => setIsAdminView(false)} />;
  }

  const { bride, groom } = weddingData.events;

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-vintage-textMain relative vintage-pattern selection:bg-vintage-green selection:text-white">
      
      {/* Audio player */}
      <AudioPlayer autoPlayTrigger={autoPlayMusic} />

      {/* Opening Envelope Modal (shows first if guest link provided and envelope not opened yet) */}
      {!isEnvelopeOpen && currentGuest && (
        <EnvelopeModal
          guestName={currentGuest.name}
          salutation={currentGuest.salutation}
          sideText={
            currentGuest.side === 'bride'
              ? 'Lời Mời Từ Gia Đình Nhà Gái'
              : currentGuest.side === 'groom'
              ? 'Lời Mời Từ Gia Đình Nhà Trai'
              : 'Lời Mời Từ Gia Đình Hai Họ'
          }
          onOpen={handleOpenEnvelope}
        />
      )}

      {/* Floating Header Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-vintage-gold/30 px-4 py-2.5 shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-vintage-ruby font-serif text-lg">囍</span>
            <span className="font-serif font-bold text-vintage-deepGreen text-sm sm:text-base tracking-wide">
              Văn Thanh & Hoài Thương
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

            <button
              onClick={() => setIsAdminView(true)}
              className="px-3 py-1.5 rounded-full bg-vintage-deepGreen text-white text-[11px] font-semibold hover:bg-vintage-green flex items-center gap-1 shadow-sm transition-colors"
            >
              <Settings className="w-3.5 h-3.5 text-vintage-goldLight" />
              <span>Quản Lý Thiệp</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection
        guestName={currentGuest?.name}
        salutation={currentGuest?.salutation}
        currentSide={currentSide}
        onSideChange={(side) => setCurrentSide(side)}
      />

      {/* Family Section */}
      <FamilySection currentSide={currentSide} />

      {/* Events Section */}
      <section className="py-12 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[1px] w-8 bg-vintage-gold/60" />
            <p className="text-xs uppercase tracking-[0.25em] text-vintage-gold font-semibold">
              Lịch Trình Sự Kiện
            </p>
            <span className="h-[1px] w-8 bg-vintage-gold/60" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-vintage-deepGreen font-bold">
            Thời Gian & Địa Điểm
          </h2>
          <p className="text-xs sm:text-sm text-vintage-textMuted mt-2 italic max-w-lg mx-auto">
            Kính mời quý khách tham dự đúng giờ để cùng chung vui và lưu lại những khoảnh khắc đẹp nhất
          </p>
        </div>

        {/* Dynamic Display based on Side */}
        <div className="space-y-8">
          {/* If Bride Side is selected or Both */}
          {(currentSide === 'bride' || currentSide === 'both') && (
            <div className="space-y-3">
              <EventCard event={bride} isPrimary={currentSide === 'bride'} />
            </div>
          )}

          {/* If Groom Side is selected or Both */}
          {(currentSide === 'groom' || currentSide === 'both') && (
            <div className="space-y-3">
              <EventCard event={groom} isPrimary={currentSide === 'groom'} />
            </div>
          )}

          {/* If looking at one side, show friendly option to view the other side */}
          {currentSide === 'bride' && (
            <div className="text-center pt-2">
              <p className="text-xs text-vintage-textMuted">
                Bạn muốn xem thêm thông tin tiệc mừng bên Nhà Trai?{' '}
                <button
                  onClick={() => setCurrentSide('groom')}
                  className="text-vintage-ruby font-semibold underline hover:text-vintage-deepRuby ml-1"
                >
                  Xem Tiệc Nhà Trai (13/12 tại Khánh Hòa) ➜
                </button>
              </p>
            </div>
          )}

          {currentSide === 'groom' && (
            <div className="text-center pt-2">
              <p className="text-xs text-vintage-textMuted">
                Bạn muốn xem thêm thông tin tiệc mừng bên Nhà Gái?{' '}
                <button
                  onClick={() => setCurrentSide('bride')}
                  className="text-vintage-green font-semibold underline hover:text-vintage-deepGreen ml-1"
                >
                  Xem Tiệc Nhà Gái (12/12 tại Lâm Đồng) ➜
                </button>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Dress Code Section */}
      <DressCodeSection />

      {/* Photo Gallery Section */}
      <GallerySection />

      {/* Gift Box / QR Mừng Cưới */}
      <GiftBoxSection />

      {/* Wishes Section */}
      <WishesSection initialGuestName={currentGuest?.name} />

      {/* Footer */}
      <Footer onOpenAdmin={() => setIsAdminView(true)} />

    </div>
  );
};

export default App;

