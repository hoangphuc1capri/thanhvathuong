import React, { useState, useEffect, useRef } from 'react';
import { Music, VolumeX, Sparkles } from 'lucide-react';

interface AudioPlayerProps {
  autoPlayTrigger?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ autoPlayTrigger }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Royalty-free romantic acoustic wedding music
  const audioSrc = "https://assets.mixkit.co/music/preview/mixkit-romantic-wedding-682.mp3";

  useEffect(() => {
    if (autoPlayTrigger && audioRef.current && !isPlaying) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        // Autoplay may be restricted until user interaction
      });
    }
  }, [autoPlayTrigger]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((e) => console.log('Audio play error', e));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={audioSrc} loop preload="auto" />
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
        {isPlaying && (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full shadow-md text-xs text-vintage-deepGreen font-medium animate-pulse border border-vintage-gold/40">
            <Sparkles className="w-3.5 h-3.5 text-vintage-gold" />
            Nhạc cưới đang phát
          </span>
        )}
        <button
          onClick={togglePlay}
          title={isPlaying ? "Tắt nhạc" : "Bật nhạc cưới"}
          className={`relative p-3.5 rounded-full shadow-xl backdrop-blur-md transition-all duration-300 transform hover:scale-110 active:scale-95 ${
            isPlaying 
              ? 'bg-vintage-green text-vintage-gold border-2 border-vintage-gold shadow-vintage-green/30' 
              : 'bg-white/90 text-vintage-textMuted border border-vintage-gold/30 hover:text-vintage-green'
          }`}
        >
          {isPlaying ? (
            <div className="relative">
              <Music className="w-5 h-5 animate-spin" style={{ animationDuration: '4s' }} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-vintage-gold rounded-full animate-ping" />
            </div>
          ) : (
            <VolumeX className="w-5 h-5" />
          )}
        </button>
      </div>
    </>
  );
};

