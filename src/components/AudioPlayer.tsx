import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Background wedding song
  const audioSrc = "/wedding-music2.m4a";

  const startPlayback = () => {
    if (!audioRef.current) return;
    audioRef.current
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch((err) => {
        console.log("Autoplay waiting for initial interaction:", err);
      });
  };

  useEffect(() => {
    // 1. Try playing immediately on mount
    startPlayback();

    // 2. Fallback listeners for browsers with strict policy
    const triggerAudio = () => {
      if (audioRef.current && audioRef.current.paused) {
        startPlayback();
      }
    };

    window.addEventListener('click', triggerAudio, { once: true });
    window.addEventListener('touchstart', triggerAudio, { once: true });
    window.addEventListener('scroll', triggerAudio, { once: true });
    window.addEventListener('mousemove', triggerAudio, { once: true });

    return () => {
      window.removeEventListener('click', triggerAudio);
      window.removeEventListener('touchstart', triggerAudio);
      window.removeEventListener('scroll', triggerAudio);
      window.removeEventListener('mousemove', triggerAudio);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(console.error);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={audioSrc}
        autoPlay
        loop
        playsInline
        preload="auto"
      />

      {/* Floating subtle music wave button */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          onClick={togglePlay}
          title={isPlaying ? "Tạm dừng nhạc" : "Bật nhạc cưới"}
          className={`group flex items-center gap-2.5 px-3.5 py-2 rounded-full backdrop-blur-md shadow-lg transition-all duration-300 border ${
            isPlaying
              ? 'bg-[#2A4436]/90 text-[#E8D5B5] border-[#C49E58]/50 shadow-[#2A4436]/20'
              : 'bg-white/90 text-[#6B635B] border-[#C49E58]/30 hover:text-[#2A4436]'
          }`}
        >
          {/* Animated sound bars */}
          {isPlaying ? (
            <div className="flex items-end gap-0.5 h-3.5">
              <span className="w-0.5 bg-[#C49E58] rounded-full animate-[bounce_1s_infinite_100ms] h-full" />
              <span className="w-0.5 bg-[#C49E58] rounded-full animate-[bounce_1s_infinite_300ms] h-2/3" />
              <span className="w-0.5 bg-[#C49E58] rounded-full animate-[bounce_1s_infinite_200ms] h-4/5" />
              <span className="w-0.5 bg-[#C49E58] rounded-full animate-[bounce_1s_infinite_400ms] h-1/2" />
            </div>
          ) : (
            <VolumeX className="w-4 h-4 text-[#8C827A]" />
          )}

          <span className="text-[11px] font-serif tracking-wider uppercase font-medium">
            {isPlaying ? 'Nhạc Cưới' : 'Bật Nhạc'}
          </span>
        </button>
      </div>
    </>
  );
};
