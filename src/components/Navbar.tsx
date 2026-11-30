import React from 'react';
import { Volume2, VolumeX, Sun, Moon } from 'lucide-react';
import { siteContent } from '../data/content';
import { sound } from '../utils/audio';
import { LoopAvatar } from './LoopAvatar';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  isMusicPlaying,
  onToggleMusic,
}) => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 dark:bg-[#121214]/85 border-b border-white/60 dark:border-[#2C2C34]/80 shadow-sm dark:shadow-none transition-colors">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
        
        {/* Avatar Head Badge & Room Title */}
        <a 
          href="#hero"
          onClick={() => sound.playClick()}
          className="flex items-center gap-2 sm:gap-3 group min-w-0"
        >
          {/* 3D Animated Video Loop Avatar */}
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
            {/* Ambient Back Glow */}
            <div 
              className="absolute inset-0 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none"
              style={{
                backgroundColor: theme === 'dark' ? 'rgba(83, 50, 201, 0.55)' : 'rgba(56, 189, 248, 0.4)',
              }}
            />
            {/* Circular Glass Capsule */}
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-white/60 dark:border-[#5332C9]/60 bg-slate-100/40 dark:bg-black/40 shadow-sm dark:shadow-[0_0_15px_rgba(83,50,201,0.4)] flex items-center justify-center backdrop-blur-xs">
              <LoopAvatar theme={theme} size={36} />
            </div>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span 
                className={`font-bold text-xs sm:text-sm tracking-wide text-slate-900 dark:text-[#ECEAF4] transition-colors truncate ${
                  theme === 'dark' ? 'group-hover:text-[#F1F95A]' : 'group-hover:text-[#FF5555]'
                }`}
              >
                Hasan's Triage<span className="hidden xs:inline"> Room</span>
              </span>
              <span 
                className="hidden sm:inline-flex px-2 py-0.5 text-[10px] font-mono font-bold rounded-full border shrink-0"
                style={{
                  backgroundColor: theme === 'dark' ? 'rgba(241, 249, 90, 0.15)' : 'rgba(255, 85, 85, 0.15)',
                  color: theme === 'dark' ? '#F1F95A' : '#FF5555',
                  borderColor: theme === 'dark' ? 'rgba(241, 249, 90, 0.3)' : 'rgba(255, 85, 85, 0.3)',
                }}
              >
                ROOM 001
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-600 dark:text-[#9A97A8] font-mono truncate">
              Live Triage Desk · KL
            </p>
          </div>
        </a>

        {/* Simplified Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {siteContent.config.nav.map(item => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => sound.playClick()}
              className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-[#9A97A8] hover:text-slate-950 dark:hover:text-[#ECEAF4] transition-colors relative py-1 group font-semibold"
            >
              {item.label}
              {item.badge && (
                <span 
                  className="ml-1.5 px-1.5 py-0.2 text-[9px] rounded-full font-mono font-bold border"
                  style={{
                    backgroundColor: theme === 'dark' ? 'rgba(241, 249, 90, 0.2)' : 'rgba(255, 85, 85, 0.15)',
                    color: theme === 'dark' ? '#F1F95A' : '#FF5555',
                    borderColor: theme === 'dark' ? 'rgba(241, 249, 90, 0.4)' : 'rgba(255, 85, 85, 0.3)',
                  }}
                >
                  {item.badge}
                </span>
              )}
              <span 
                className="absolute bottom-0 left-0 w-0 h-0.5 transition-all group-hover:w-full"
                style={{ backgroundColor: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
              />
            </a>
          ))}
        </nav>

        {/* Controls: Audio & Theme */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={() => {
              sound.playClick();
              onToggleMusic();
            }}
            aria-label={isMusicPlaying ? 'Stop Background Music' : 'Play Background Music'}
            className="h-8 px-2 sm:h-9 sm:px-2.5 rounded-lg bg-white/90 dark:bg-[#1B1B20] border border-slate-300 dark:border-[#2C2C34] hover:border-[#5332C9] flex items-center gap-1 sm:gap-1.5 text-slate-700 dark:text-[#9A97A8] hover:text-slate-950 dark:hover:text-[#ECEAF4] shadow-sm transition-all cursor-pointer group shrink-0"
            title={isMusicPlaying ? 'Stop Music (Legend by Pufino)' : 'Play Music (Legend by Pufino)'}
          >
            {isMusicPlaying ? (
              <>
                <Volume2 
                  size={15} 
                  style={{ color: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
                />
                <span className="flex items-end gap-0.5 h-3">
                  <span 
                    className="w-0.5 h-3 animate-pulse rounded-full" 
                    style={{ backgroundColor: theme === 'dark' ? '#F1F95A' : '#FF5555' }} 
                  />
                  <span 
                    className="w-0.5 h-2 animate-bounce rounded-full" 
                    style={{ backgroundColor: theme === 'dark' ? '#F1F95A' : '#FF5555' }} 
                  />
                  <span 
                    className="w-0.5 h-3.5 animate-pulse rounded-full" 
                    style={{ backgroundColor: theme === 'dark' ? '#F1F95A' : '#FF5555' }} 
                  />
                </span>
              </>
            ) : (
              <VolumeX size={15} className="text-slate-400 dark:text-zinc-500" />
            )}
          </button>

          <button
            onClick={() => {
              sound.playClick();
              onToggleTheme();
            }}
            aria-label="Toggle Theme"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white/90 dark:bg-[#1B1B20] border border-slate-300 dark:border-[#2C2C34] hover:border-[#5332C9] flex items-center justify-center text-slate-700 dark:text-[#9A97A8] hover:text-slate-950 dark:hover:text-[#ECEAF4] shadow-sm transition-all cursor-pointer shrink-0"
            title={theme === 'dark' ? 'Switch to Day Sky Mode' : 'Switch to Night Starry Mode'}
          >
            {theme === 'dark' ? <Sun size={15} className="text-[#F1F95A]" /> : <Moon size={15} className="text-[#FF5555]" />}
          </button>
        </div>
      </div>
    </header>
  );
};
