import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Track } from '../types';

export const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    artist: 'SynthAI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon/400/400',
  },
  {
    id: '2',
    title: 'Cyber Soul',
    artist: 'Machine Core',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber/400/400',
  },
  {
    id: '3',
    title: 'Midnight Grid',
    artist: 'Bot-99',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/void/400/400',
  },
];

interface MusicPlayerProps {
  currentTrackIndex: number;
  setCurrentTrackIndex: (index: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export default function MusicPlayer({ 
  currentTrackIndex, 
  setCurrentTrackIndex, 
  isPlaying, 
  setIsPlaying 
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipForward = () => {
    setCurrentTrackIndex((currentTrackIndex + 1) % DUMMY_TRACKS.length);
  };

  const skipBack = () => {
    setCurrentTrackIndex((currentTrackIndex - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <footer className="h-24 bg-surface border-t border-border grid grid-cols-[280px_1fr_280px] items-center px-6">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />
      
      {/* Now Playing */}
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 bg-zinc-900 rounded overflow-hidden flex-shrink-0 border border-border">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="min-w-0">
          <h4 className="text-sm font-bold truncate text-text-main">{currentTrack.title}</h4>
          <p className="text-xs text-text-muted truncate">{currentTrack.artist} • Generated 2026</p>
        </div>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-6">
          <button onClick={skipBack} className="text-text-muted hover:text-text-main transition-colors">
            <SkipBack size={20} fill="currentColor" />
          </button>
          <button 
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-text-main text-bg flex items-center justify-center hover:scale-105 transition-transform active:scale-95"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
          <button onClick={skipForward} className="text-text-muted hover:text-text-main transition-colors">
            <SkipForward size={20} fill="currentColor" />
          </button>
        </div>
        <div className="w-[400px] h-1 bg-[#333] rounded-full relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-accent-primary shadow-[0_0_8px_var(--color-accent-primary)] rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0 }}
          />
        </div>
      </div>

      {/* Volume/Meta */}
      <div className="flex justify-end items-center gap-4 text-xs text-text-muted">
        <div className="flex items-center gap-2">
          <Volume2 size={16} />
          <span>72%</span>
        </div>
        <span className="border-l border-border pl-4">LOSSLESS</span>
      </div>
    </footer>
  );
}
