import React, { useEffect, useRef, useState } from 'react';
import { sound } from '../utils/audio';
import { SecurityShieldLoader } from './SecurityShieldLoader';

interface PreloaderProps {
  onEnter: (soundEnabled: boolean) => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onEnter }) => {
  const [phase, setPhase] = useState<'welcome' | 'entering'>('welcome');
  const [welcomeStep, setWelcomeStep] = useState<number>(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(sound.getIsMusicPlaying());
  const [userDesiredMusic, setUserDesiredMusic] = useState<boolean>(sound.getUserDesiredMusic());
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  // Subscribe directly to central SoundFX single source of truth
  useEffect(() => {
    const unsub = sound.subscribeMusic((playing, desired) => {
      setIsMusicPlaying(playing);
      setUserDesiredMusic(desired);
    });
    return () => unsub();
  }, []);

  // 1. Guaranteed Video Autoplay & Fallback Audio Pipeline
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;

      const attemptPlay = () => {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsVideoPlaying(true);
            })
            .catch(() => {
              // Browser policy restricted initial autoplay without gesture
              const unlockVideo = () => {
                video.play().then(() => setIsVideoPlaying(true)).catch(() => {});
                window.removeEventListener('pointerdown', unlockVideo);
                window.removeEventListener('touchstart', unlockVideo);
                window.removeEventListener('keydown', unlockVideo);
              };
              window.addEventListener('pointerdown', unlockVideo, { once: true, passive: true });
              window.addEventListener('touchstart', unlockVideo, { once: true, passive: true });
              window.addEventListener('keydown', unlockVideo, { once: true, passive: true });
            });
        }
      };

      attemptPlay();
    }

    // Step 1: "Welcome" fades in
    const timerStep1 = setTimeout(() => {
      setWelcomeStep(1);
    }, 150);

    // Step 2: "to Hasan's Triage Room" reveals
    const timerStep2 = setTimeout(() => {
      setWelcomeStep(2);
    }, 900);

    // Step 3: Enter button & Sound toggle appear
    const timerStep3 = setTimeout(() => {
      setWelcomeStep(3);
    }, 2000);

    return () => {
      clearTimeout(timerStep1);
      clearTimeout(timerStep2);
      clearTimeout(timerStep3);
    };
  }, []);

  // Instant single-click toggle background music
  const handleToggleSound = () => {
    sound.playHover();
    sound.toggleMusic();
  };

  // Handle Enter transition into website (music continues seamlessly without restart)
  const handleEnter = () => {
    sound.playClick();
    const shouldPlay = sound.getUserDesiredMusic();
    if (shouldPlay) {
      // Direct call inside click gesture ensures browser policy allows audio playback
      sound.startMusic(true);
    }
    setPhase('entering');
    setTimeout(() => {
      onEnter(shouldPlay);
    }, 850);
  };

  return (
    <div
      onTouchMove={(e) => e.stopPropagation()}
      className={`fixed inset-0 z-[100] bg-[#05030A] flex items-center justify-center overflow-hidden overscroll-none touch-none transition-all duration-900 ease-in-out select-none ${
        phase === 'entering'
          ? 'opacity-0 scale-[1.02] filter blur-xs pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
    >
      {/* 
        ========================================================================
        1. Background Cinematic Video & Instant High-Res Poster Layer:
           - Instant 0ms visual: High-res poster pre-renders immediately (zero black screen!)
           - Desktop: Landscape orientation rotated 90 degrees (100vmax coverage)
           - Mobile: Upright portrait mode (w-full h-full object-cover)
           - Smooth looping video plays seamlessly on top of poster
        ========================================================================
      */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        
        {/* Instant Poster Backup (Guarantees zero black screen delay even before video buffers) */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-90 transition-opacity duration-1000 hidden md:block"
          style={{
            backgroundImage: 'url(/assets/video/preloader-poster-landscape.jpg)',
            filter: 'contrast(1.12) brightness(1.0)',
          }}
        />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-90 transition-opacity duration-1000 block md:hidden"
          style={{
            backgroundImage: 'url(/assets/video/preloader-poster.jpg)',
            filter: 'contrast(1.12) brightness(1.0)',
          }}
        />

        {/* 
          Single Unified Hardware-Accelerated Video Tag:
          - Desktop (md:): Rotated 90 degrees around center with 100vmax dimensions
          - Mobile: Upright portrait orientation
        */}
        <video
          ref={videoRef}
          src="/assets/video/preloader.mp4"
          poster="/assets/video/preloader-poster-landscape.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
          aria-hidden="true"
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload nofullscreen noremoteplayback"
          onCanPlay={() => {
            if (videoRef.current && videoRef.current.paused) {
              videoRef.current.play().then(() => setIsVideoPlaying(true)).catch(() => {});
            }
          }}
          onLoadedData={() => setIsVideoPlaying(true)}
          style={{ imageRendering: '-webkit-optimize-contrast' }}
          className={`absolute pointer-events-none transition-opacity duration-700 filter contrast-[1.12] brightness-[1.0] ${
            isVideoPlaying ? 'opacity-95' : 'opacity-85'
          } inset-0 w-full h-full object-cover md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[100vmax] md:h-[100vmax] md:rotate-90 md:object-cover`}
        />

        {/* Cinematic Atmospheric Overlay: Soft blur with bright clarity */}
        <div className="absolute inset-0 z-10 bg-black/45 backdrop-blur-[6px]" />
      </div>

      {/* 
        ========================================================================
        2. Minimalistic Premium Welcome Experience
           - "Welcome to Hasan's Triage Room"
           - Enter Button & Sound System Toggle
        ========================================================================
      */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center">
        <div className="flex flex-col items-center max-w-2xl mx-auto space-y-5">
          
          {/* Step 1: "WELCOME" */}
          <div
            className={`transition-all duration-1000 ease-out transform ${
              welcomeStep >= 1
                ? 'opacity-100 scale-100 translate-y-0'
                : 'opacity-0 scale-95 translate-y-3'
            }`}
          >
            <span className="text-xs sm:text-sm font-mono tracking-[0.38em] uppercase text-white/70 font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
              Welcome
            </span>
          </div>

          {/* Step 2: "to Hasan's Triage Room" */}
          <div
            className={`transition-all duration-1000 ease-out transform ${
              welcomeStep >= 2
                ? 'opacity-100 scale-100 translate-y-0'
                : 'opacity-0 scale-95 translate-y-3'
            }`}
          >
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[11px] sm:text-xs font-mono tracking-[0.25em] text-white/50 uppercase">
                to
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-sans font-light tracking-[0.14em] uppercase text-white drop-shadow-[0_2px_24px_rgba(255,255,255,0.3)]">
                Hasan's Triage Room
              </h1>
              {/* Minimalist subtle divider */}
              <div className="w-10 h-[1px] bg-white/30 mt-3" />
            </div>
          </div>

          {/* Step 3: Enter Button & Sound System Toggle */}
          <div
            className={`pt-3 flex flex-col items-center gap-3.5 transition-all duration-800 ease-out transform ${
              welcomeStep >= 3
                ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
            }`}
          >
            {/* Minimalist Premium Enter Button */}
            <button
              onClick={handleEnter}
              onMouseEnter={() => sound.playHover()}
              className="group relative px-9 py-3 rounded-full font-mono tracking-[0.22em] text-xs uppercase font-semibold bg-white text-black hover:bg-[#F1F95A] transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.35)] hover:shadow-[0_0_35px_rgba(241,249,90,0.6)] hover:scale-105 active:scale-95 flex items-center gap-2.5 cursor-pointer overflow-hidden"
            >
              <span className="relative z-10">Enter</span>
              <svg
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            {/* Minimalist Sound System Toggle (Live toggle of background music) */}
            <button
              onClick={handleToggleSound}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 hover:border-white/25 text-[11px] font-mono text-white/80 hover:text-white transition-all cursor-pointer shadow-sm"
              title={userDesiredMusic ? 'Click to mute music' : 'Click to unmute music'}
            >
              {/* Audio visualizer indicator */}
              <span className="flex items-center gap-0.5 h-2.5 w-3.5">
                <span
                  className={`w-0.5 rounded-full transition-all duration-300 ${
                    userDesiredMusic && isMusicPlaying ? 'h-2.5 bg-[#F1F95A] animate-pulse' : 'h-1 bg-white/30'
                  }`}
                />
                <span
                  className={`w-0.5 rounded-full transition-all duration-300 ${
                    userDesiredMusic && isMusicPlaying ? 'h-3.5 bg-[#F1F95A] animate-pulse delay-75' : 'h-1 bg-white/30'
                  }`}
                />
                <span
                  className={`w-0.5 rounded-full transition-all duration-300 ${
                    userDesiredMusic && isMusicPlaying ? 'h-2 bg-[#F1F95A] animate-pulse delay-150' : 'h-1 bg-white/30'
                  }`}
                />
              </span>

              <span className="tracking-wider">
                {userDesiredMusic ? (
                  <span className="text-[#F1F95A] font-medium">Sound: ON</span>
                ) : (
                  <span className="text-white/50">Sound: OFF</span>
                )}
              </span>
              <span className="text-[10px] text-white/40 ml-1">
                {userDesiredMusic ? '(click to mute)' : '(click to turn on)'}
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* 
        ========================================================================
        3. Bottom Middle Security Shield Animation Loader
           - Displays the animated SVG shield with scanning laser and pulsing lock
           - Stays active in the bottom middle until user clicks "Enter"
        ========================================================================
      */}
      <div className="absolute bottom-5 sm:bottom-7 md:bottom-9 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center justify-center pointer-events-none transition-all duration-700">
        <SecurityShieldLoader size={68} />
        <span className="mt-2 text-[9px] sm:text-[10px] font-mono tracking-[0.28em] text-white/50 uppercase drop-shadow-sm">
          Diagnostic Room · Clear
        </span>
      </div>

    </div>
  );
};

export default Preloader;
