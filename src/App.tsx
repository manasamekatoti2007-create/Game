import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer, { DUMMY_TRACKS } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Gamepad2, ChevronRight, Activity, Zap } from 'lucide-react';

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  return (
    <div className="h-screen w-screen flex flex-col font-sans bg-bg text-text-main overflow-hidden border border-border">
      {/* Header */}
      <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-6 shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-sm shadow-[0_0_10px_var(--color-accent-primary)]" />
          <h1 className="text-lg font-extrabold uppercase tracking-[0.2em] text-accent-primary">SynthPulse</h1>
        </div>
        
        <div className="flex items-center gap-6 text-[11px] font-bold text-text-muted">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
            <span className="uppercase tracking-widest">v3.1.0 - LIVE</span>
          </div>
          <span className="opacity-30">|</span>
          <div className="flex items-center gap-2">
            <Gamepad2 size={14} className="text-accent-primary" />
            <span className="uppercase tracking-widest">GAMING MODE: ON</span>
          </div>
        </div>
      </header>

      {/* Main Grid Shell */}
      <div className="flex-1 grid grid-cols-[280px_1fr_280px] overflow-hidden">
        
        {/* Left Sidebar: Playlist */}
        <aside className="bg-surface border-r border-border p-6 flex flex-col gap-6">
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted mb-4 border-b border-border/50 pb-2 flex items-center justify-between">
              AI_GENERATED_QUEUE
              <Activity size={12} className="text-accent-primary" />
            </h3>
            <div className="space-y-1">
              {DUMMY_TRACKS.map((track, idx) => (
                <button
                  key={track.id}
                  onClick={() => {
                    setCurrentTrackIndex(idx);
                    setIsPlaying(true);
                  }}
                  className={`w-full flex items-center gap-3 p-2.5 rounded transition-all group ${
                    currentTrackIndex === idx 
                      ? 'bg-accent-primary/5 border-l-2 border-accent-primary' 
                      : 'hover:bg-white/5 border-l-2 border-transparent'
                  }`}
                >
                  <div className={`w-8 h-8 rounded shrink-0 flex items-center justify-center ${
                    currentTrackIndex === idx ? 'bg-accent-primary/20' : 'bg-black/40'
                  }`}>
                    <Terminal size={14} className={currentTrackIndex === idx ? 'text-accent-primary' : 'text-text-muted'} />
                  </div>
                  <div className="text-left min-w-0">
                    <h4 className={`text-xs font-bold truncate ${currentTrackIndex === idx ? 'text-accent-primary' : 'text-text-main group-hover:text-accent-primary'}`}>
                      {track.title}
                    </h4>
                    <p className="text-[10px] text-text-muted truncate">{track.artist}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto bg-white/[0.02] border border-border p-4 rounded-lg">
            <h4 className="text-[9px] font-black tracking-widest text-text-muted uppercase mb-2">System Broadcast</h4>
            <p className="text-[10px] text-text-muted italic leading-relaxed">
              "NEON DREAMS" IS TRENDING IN SECTOR 7. SYNC SCORE MULTIPLIER ACTIVE.
            </p>
          </div>
        </aside>

        {/* Center: Snake Game */}
        <main className="bg-[radial-gradient(circle_at_center,#111_0%,#050505_100%)] flex flex-col items-center justify-center p-8 relative">
          <SnakeGame 
            score={score} 
            setScore={setScore} 
            highScore={highScore} 
            setHighScore={setHighScore} 
          />
          <div className="mt-8 flex items-center gap-3 text-text-muted animate-pulse">
            <span className="text-[10px] uppercase font-bold tracking-[0.3em]">Use Arrow Keys to Navigate</span>
            <ChevronRight size={12} />
          </div>
        </main>

        {/* Right Sidebar: Stats */}
        <aside className="bg-surface border-l border-border p-6 flex flex-col gap-4 overflow-y-auto">
          <div className="bg-white/5 border border-border/50 p-5 rounded-lg group hover:border-accent-primary/50 transition-colors">
            <div className="text-[10px] uppercase tracking-widest text-text-muted mb-2 font-bold">Current Score</div>
            <div className="font-mono text-5xl font-black text-accent-primary drop-shadow-[0_0_15px_rgba(0,242,255,0.4)] tracking-tighter glitch">
              {score.toString().padStart(6, '0')}
            </div>
          </div>

          <div className="bg-white/5 border border-border/50 p-5 rounded-lg group hover:border-accent-secondary/50 transition-colors">
            <div className="text-[10px] uppercase tracking-widest text-text-muted mb-2 font-bold">High Score</div>
            <div className="font-mono text-4xl font-black text-text-main tracking-tighter glitch">
              {highScore.toString().padStart(6, '0')}
            </div>
          </div>

          <div className="bg-white/5 border border-border/50 p-5 rounded-lg">
            <div className="text-[10px] uppercase tracking-widest text-text-muted mb-2 font-bold">Tempo Sync</div>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-mono font-bold text-accent-secondary glitch">128</span>
              <span className="text-[10px] text-text-muted uppercase font-bold">BPM</span>
            </div>
          </div>

          <div className="bg-white/5 border border-border/50 p-5 rounded-lg flex-1">
            <div className="text-[10px] uppercase tracking-widest text-text-muted mb-4 font-bold">Live Visualizer</div>
            <div className="flex items-end gap-[3px] h-12">
              {[0.4, 0.8, 0.6, 0.9, 0.3, 0.7, 0.5, 0.85, 0.4, 0.6, 0.7, 0.2, 0.5, 0.9].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ height: isPlaying ? [h * 100 + '%', (1 - h) * 100 + '%', h * 100 + '%'] : h * 100 + '%' }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
                  className="flex-1 bg-accent-primary opacity-60 rounded-t-sm"
                />
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Footer Player */}
      <MusicPlayer 
        currentTrackIndex={currentTrackIndex}
        setCurrentTrackIndex={setCurrentTrackIndex}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
      />
    </div>
  );
}
