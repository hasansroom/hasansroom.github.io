import React, { useRef, useState, useEffect } from 'react';
import { ArrowDownRight, FileText } from 'lucide-react';
import { siteContent } from '../data/content';
import { sound } from '../utils/audio';

interface HeroProps {
  theme: 'dark' | 'light';
}

export const Hero: React.FC<HeroProps> = ({ theme }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 35 });
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchHolding, setIsTouchHolding] = useState(false);
  const [isNameHovered, setIsNameHovered] = useState(false);
  const touchTimerRef = useRef<number | null>(null);

  const handleNameTouch = () => {
    setIsNameHovered(true);
    if (touchTimerRef.current) clearTimeout(touchTimerRef.current);
    touchTimerRef.current = setTimeout(() => {
      setIsNameHovered(false);
    }, 2000);
  };

  // Typewriter roles effect inspired by reference video
  const roles = [
    'Business and Systems Analyst',
    'Operational Triage Specialist',
    'ITIL Dual-SLA Architect',
    'Process & Friction Auditor',
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: number;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeout = window.setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 70);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeout = window.setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = window.setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 35);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex]);

  // Desktop fine-pointer detection to prevent touchscreens from triggering sticky hover
  const hasFinePointer = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasFinePointer()) return;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y });
  };

  const handleMouseEnter = () => {
    if (hasFinePointer()) {
      setIsHovering(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  const handleTouchStart = () => {
    setIsHovering(false);
    setIsTouchHolding(true);
  };

  const handleTouchEnd = () => {
    setIsTouchHolding(false);
    setIsHovering(false);
  };

  return (
    <section 
      id="hero"
      className="relative min-h-[calc(100vh-4.5rem)] flex items-center justify-center overflow-hidden py-10 lg:py-24 z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Column (55%): Systems Hook */}
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-white/60 dark:bg-[var(--surface)] border border-white/80 dark:border-[var(--border)] mb-4 sm:mb-5 shadow-xs backdrop-blur-md">
              <span 
                className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full animate-pulse" 
                style={{ backgroundColor: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
              />
              <span className="text-[10px] sm:text-xs font-mono text-slate-600 dark:text-[var(--muted)] uppercase tracking-wider">
                LIVE TRIAGE DESK · <strong 
                  className="font-bold"
                  style={{ color: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
                >
                  ROOM 001
                </strong>
              </span>
            </div>

            {/* Name - Norwide Wide Display Font with Interactive 5-Layer Chromatic Aberration & Glitch Effect */}
            <div 
              onMouseEnter={() => setIsNameHovered(true)}
              onMouseLeave={() => setIsNameHovered(false)}
              onTouchStart={handleNameTouch}
              className="relative inline-block cursor-pointer select-none mb-4 sm:mb-6 group max-w-full"
            >
              {/* Layer 1: Base Text (Solid color, defines document flow and box dimensions) */}
              <h1 className="font-norwide text-[2.2rem] xs:text-[2.7rem] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-bold tracking-[0.02em] sm:tracking-[0.05em] leading-[1.02] sm:leading-[1.05] uppercase text-slate-900 dark:text-white flex flex-col gap-1.5 xs:gap-2 sm:gap-3">
                <span>MOHAMMAD</span>
                <span>HASAN</span>
              </h1>

              {/* Layer 2: Cyan Channel (#00e5ff, screen in dark, multiply in light) */}
              <div 
                aria-hidden="true"
                className={`font-norwide text-[2.2rem] xs:text-[2.7rem] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-bold tracking-[0.02em] sm:tracking-[0.05em] leading-[1.02] sm:leading-[1.05] uppercase absolute inset-0 pointer-events-none flex flex-col gap-1.5 xs:gap-2 sm:gap-3 glitch-layer text-[#0284c7] dark:text-[#00e5ff] mix-blend-multiply dark:mix-blend-screen ${
                  isNameHovered ? 'glitch-hover-cyan' : 'glitch-idle-cyan'
                }`}
              >
                <span>MOHAMMAD</span>
                <span>HASAN</span>
              </div>

              {/* Layer 3: Red Channel (#ff0040, screen in dark, multiply in light) */}
              <div 
                aria-hidden="true"
                className={`font-norwide text-[2.2rem] xs:text-[2.7rem] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-bold tracking-[0.02em] sm:tracking-[0.05em] leading-[1.02] sm:leading-[1.05] uppercase absolute inset-0 pointer-events-none flex flex-col gap-1.5 xs:gap-2 sm:gap-3 glitch-layer text-[#e11d48] dark:text-[#ff0040] mix-blend-multiply dark:mix-blend-screen ${
                  isNameHovered ? 'glitch-hover-red' : 'glitch-idle-red'
                }`}
              >
                <span>MOHAMMAD</span>
                <span>HASAN</span>
              </div>

              {/* Layer 4: Solid Slice Top (clip-path: inset(8% 0 58% 0)) */}
              <div 
                aria-hidden="true"
                className={`font-norwide text-[2.2rem] xs:text-[2.7rem] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-bold tracking-[0.02em] sm:tracking-[0.05em] leading-[1.02] sm:leading-[1.05] uppercase absolute inset-0 pointer-events-none flex flex-col gap-1.5 xs:gap-2 sm:gap-3 glitch-layer text-slate-900 dark:text-white ${
                  isNameHovered ? 'glitch-hover-slice-top' : 'glitch-idle-slice-top'
                }`}
              >
                <span>MOHAMMAD</span>
                <span>HASAN</span>
              </div>

              {/* Layer 5: Solid Slice Bottom (clip-path: inset(58% 0 8% 0)) */}
              <div 
                aria-hidden="true"
                className={`font-norwide text-[2.2rem] xs:text-[2.7rem] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-bold tracking-[0.02em] sm:tracking-[0.05em] leading-[1.02] sm:leading-[1.05] uppercase absolute inset-0 pointer-events-none flex flex-col gap-1.5 xs:gap-2 sm:gap-3 glitch-layer text-slate-900 dark:text-white ${
                  isNameHovered ? 'glitch-hover-slice-bottom' : 'glitch-idle-slice-bottom'
                }`}
              >
                <span>MOHAMMAD</span>
                <span>HASAN</span>
              </div>
            </div>

            {/* Animated Role with Typewriter & Blinking Cursor from Video Reference */}
            <div className="h-8 flex items-center gap-2 mb-6">
              <span 
                className="text-sm sm:text-base font-mono font-bold"
                style={{ color: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
              >
                {displayedText}
              </span>
              <span 
                className="w-2 h-5 animate-pulse" 
                style={{ backgroundColor: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
              />
            </div>

            {/* The Locked Hero Line with Caudex Editorial Serif */}
            <p 
              className="font-caudex text-base sm:text-xl text-[var(--text)] font-normal leading-relaxed max-w-2xl mb-6 border-l-4 pl-4"
              style={{ borderLeftColor: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
            >
              "{siteContent.config.heroLine}"
            </p>

            <p className="text-xs sm:text-sm text-[var(--muted)] max-w-xl mb-8 leading-relaxed">
              Specialized in discovering business friction, ITIL dual-SLA logic, operational bottlenecks, and engineering AI-assisted enterprise systems.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="#cases"
                onClick={() => sound.playClick()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm transition-all shadow-md group cursor-pointer text-center"
                style={{
                  backgroundColor: theme === 'dark' ? '#F1F95A' : '#FF5555',
                  color: theme === 'dark' ? '#121214' : '#FFFFFF',
                }}
              >
                <span>See My Cases</span>
                <ArrowDownRight size={18} className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <a
                href="/assets/Hasan_CV.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/60 dark:bg-[var(--surface)] text-slate-800 dark:text-[var(--text)] border border-white/80 dark:border-[var(--border)] hover:border-[#5332C9] font-medium text-sm transition-all shadow-xs cursor-pointer backdrop-blur-md text-center"
              >
                <FileText size={18} className="text-[#5332C9] dark:text-[#B8A6FF]" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right Column (45%): Studioform Face Reveal with 3D Curved Edge Blending */}
          <div className="lg:col-span-5 relative flex justify-center items-center mt-6 lg:mt-0">
            {/* Ambient 3D Rim & Atmospheric Depth Diffusion */}
            <div 
              className="absolute w-[85%] h-[85%] rounded-full pointer-events-none transition-all duration-700 -z-0"
              style={{
                background: theme === 'dark'
                  ? 'radial-gradient(ellipse at center, rgba(83, 50, 201, 0.28) 0%, rgba(143, 120, 240, 0.12) 42%, transparent 72%)'
                  : 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.35) 0%, rgba(147, 197, 253, 0.16) 48%, transparent 75%)',
                filter: 'blur(45px)',
              }}
            />

            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchEnd}
              className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg aspect-[4/5] cursor-crosshair group flex items-end justify-center select-none z-10"
            >
              {/* Masked Portrait Container: Soft bottom fade only applies to the portrait images, NOT the badge */}
              <div 
                className="relative w-full h-full flex items-end justify-center"
                style={{
                  maskImage: 'linear-gradient(to bottom, black 0%, black 80%, transparent 98%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 80%, transparent 98%)',
                }}
              >
                {theme === 'dark' ? (
                  <>
                    {/* Layer 1: Dark Silhouette Base with 3D soft curved blending */}
                    <img
                      src="/assets/portrait/hasan-portrait-silhouette.png"
                      alt="Hasan Silhouette"
                      className="w-full h-full object-contain filter contrast-125 select-none pointer-events-none drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)]"
                    />

                    {/* Layer 2: True Color Face - Instant full reveal while holding finger on mobile, spotlight torch on desktop hover */}
                    <img
                      src="/assets/portrait/hasan-portrait-cutout.png"
                      alt={siteContent.config.owner}
                      className="absolute inset-0 w-full h-full object-contain select-none pointer-events-none filter contrast-110"
                      style={{
                        WebkitMaskImage: isTouchHolding
                          ? 'radial-gradient(circle at center, black 100%, black 100%)'
                          : isHovering 
                            ? `radial-gradient(150px circle at ${coords.x}% ${coords.y}%, black 25%, rgba(0,0,0,0.4) 65%, transparent 85%)`
                            : `radial-gradient(0px circle at 50% 50%, transparent 0%, transparent 100%)`,
                        maskImage: isTouchHolding
                          ? 'radial-gradient(circle at center, black 100%, black 100%)'
                          : isHovering
                            ? `radial-gradient(150px circle at ${coords.x}% ${coords.y}%, black 25%, rgba(0,0,0,0.4) 65%, transparent 85%)`
                            : `radial-gradient(0px circle at 50% 50%, transparent 0%, transparent 100%)`,
                        opacity: isTouchHolding || isHovering ? 1 : 0,
                        transition: isTouchHolding ? 'opacity 0.12s ease' : 'mask-image 0.15s ease, opacity 0.2s ease',
                      }}
                    />
                  </>
                ) : (
                  /* Daytime Mode: Full clear portrait in crisp light with 3D curved depth */
                  <img
                    src="/assets/portrait/hasan-portrait-cutout.png"
                    alt={siteContent.config.owner}
                    className="w-full h-full object-contain filter contrast-105 drop-shadow-[0_20px_45px_rgba(83,50,201,0.18)] select-none"
                  />
                )}
              </div>

              {/* Crisp, high-contrast, glowing 'Hold finger to reveal face' badge (completely outside image mask) */}
              {theme === 'dark' && !isHovering && !isTouchHolding && (
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#0D091A]/95 backdrop-blur-xl border border-[#F1F95A]/70 shadow-[0_0_24px_rgba(241,249,90,0.3),0_6px_16px_rgba(0,0,0,0.9)] pointer-events-none whitespace-nowrap transition-all duration-300">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F1F95A] opacity-80" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F1F95A]" />
                  </span>
                  <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-[#F1F95A] uppercase">
                    <span className="sm:hidden">Hold finger to reveal face</span>
                    <span className="hidden sm:inline">Hover to reveal face</span>
                  </span>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
