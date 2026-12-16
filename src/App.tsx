import { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DiagnoseSection } from './components/DiagnoseSection';
import { CasesSection } from './components/CasesSection';
import { ToolkitSection } from './components/ToolkitSection';
import { FieldExperiencesSection } from './components/FieldExperiencesSection';
import { ContactSection } from './components/ContactSection';
import { EventModal } from './components/EventModal';
import { ProjectModal } from './components/ProjectModal';
import { AvatarCompanion } from './components/AvatarCompanion';
import { SkyAtmosphere } from './components/SkyAtmosphere';
import { WaterRipples } from './components/WaterRipples';
import { GhostCursor } from './components/GhostCursor';
import { Preloader } from './components/Preloader';
import type { EventItem, Project } from './types';
import { sound } from './utils/audio';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isMusicPlaying, setIsMusicPlaying] = useState(sound.getIsMusicPlaying());
  const [currentSection, setCurrentSection] = useState('hero');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [customAvatarBubble, setCustomAvatarBubble] = useState<{ message: string; subtext?: string } | null>(null);
  const [showPreloader, setShowPreloader] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);

  // Detect physical desktop mouse pointer (prevents heavy WebGL cursor shaders from mounting on iPhones/touchscreens)
  useEffect(() => {
    const updateDesktop = () => {
      setIsDesktop(
        typeof window !== 'undefined' &&
        window.innerWidth >= 768 &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches
      );
    };
    updateDesktop();
    window.addEventListener('resize', updateDesktop);
    return () => window.removeEventListener('resize', updateDesktop);
  }, []);

  // Subscribe to background music playback state
  useEffect(() => {
    const unsubscribe = sound.subscribeMusic((playing) => {
      setIsMusicPlaying(playing);
    });
    return () => unsubscribe();
  }, []);

  // Strict scroll lock while on the Preloader & Guaranteed landing at (0, 0) on Enter
  useEffect(() => {
    if (showPreloader) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
      if (lenisRef.current) {
        lenisRef.current.stop();
        lenisRef.current.scrollTo(0, { immediate: true });
      }
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
        lenisRef.current.start();
      }
    }
  }, [showPreloader]);

  // Lock body scroll and pause smooth scroll whenever an inspection modal (EventModal / ProjectModal) is open
  useEffect(() => {
    if (selectedEvent || selectedProject) {
      if (lenisRef.current) {
        lenisRef.current.stop();
      }
      const prevOverflow = document.body.style.overflow;
      const prevTouchAction = document.body.style.touchAction;
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';

      return () => {
        document.body.style.overflow = prevOverflow;
        document.body.style.touchAction = prevTouchAction;
        if (lenisRef.current && !showPreloader) {
          lenisRef.current.start();
        }
      };
    }
  }, [selectedEvent, selectedProject, showPreloader]);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // If preloader is active on initial mount, pause lenis immediately
    if (showPreloader) {
      lenis.stop();
    }

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Track active section using native off-thread IntersectionObserver
    // (Completely eliminates 60fps forced synchronous reflows & layout thrashing on mobile)
    const sections = ['hero', 'diagnose', 'cases', 'about', 'toolkit', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCurrentSection(entry.target.id);
          }
        }
      },
      {
        root: null,
        rootMargin: '-20% 0px -40% 0px',
        threshold: 0.15,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Synchronize HTML & Body theme classes and data-theme attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      document.body.classList.add('light');
      document.body.classList.remove('dark');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleMusic = () => {
    sound.toggleMusic();
  };

  const handleAvatarSpeak = (message: string, subtext?: string) => {
    setCustomAvatarBubble({ message, subtext });
  };

  return (
    <div className={`min-h-screen relative overflow-x-hidden transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-[#121214] text-[#ECEAF4]' 
        : 'bg-[#F4F8FD] text-slate-900'
    }`}>
      
      {/* Cinematic Award-Winning Preloader & Entrance Experience */}
      {showPreloader && (
        <Preloader
          onEnter={(soundEnabled: boolean) => {
            setShowPreloader(false);
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
            if (lenisRef.current) {
              lenisRef.current.scrollTo(0, { immediate: true });
              lenisRef.current.start();
            }
            if (soundEnabled) {
              sound.startMusic(true);
            } else {
              sound.startMusic(false);
            }
          }}
        />
      )}
      
      {/* Ethereal Atmospheric Gaussian Blur Mesh Orbs in Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {theme === 'light' ? (
          <>
            {/* Soft Celestial Sky Orbs from user reference */}
            <div className="absolute -top-32 -left-32 w-[650px] h-[650px] rounded-full bg-[#0EA5E9]/25 blur-[130px]" />
            <div className="absolute top-[20%] -right-40 w-[700px] h-[700px] rounded-full bg-[#38BDF8]/20 blur-[150px]" />
            <div className="absolute top-[50%] left-[10%] w-[800px] h-[800px] rounded-full bg-[#2563EB]/15 blur-[160px]" />
            <div className="absolute bottom-[10%] right-[5%] w-[600px] h-[600px] rounded-full bg-[#0284C7]/20 blur-[140px]" />
          </>
        ) : (
          <>
            {/* Deep Nocturnal Purple / Indigo Glows */}
            <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-[#5332C9]/20 blur-[140px]" />
            <div className="absolute top-[35%] right-0 w-[600px] h-[600px] rounded-full bg-[#7C3AED]/12 blur-[150px]" />
            <div className="absolute bottom-[15%] left-[10%] w-[600px] h-[600px] rounded-full bg-[#5332C9]/15 blur-[140px]" />
          </>
        )}
      </div>
      
      {/* Living Atmospheric Sky (Realistic clouds & stars in Night / birds & planes in Day) */}
      <SkyAtmosphere theme={theme} />

      {/* Interactive Water Ripples (Strictly Light Mode Only on the Blue & White Sky Background) */}
      <WaterRipples theme={theme} />

      {/* Fluid Smoky GhostCursor Trail (Strictly dark mode desktop with mouse only; never mounted on iPhones/touch screens) */}
      {theme === 'dark' && isDesktop && (
        <div className="hidden md:block pointer-events-none">
          <GhostCursor
            color="#B19EEF"
            brightness={0.85}
            trailLength={12}
            inertia={0.15}
            bloomStrength={0.15}
            mixBlendMode="screen"
            zIndex={2}
          />
        </div>
      )}

      {/* Top Navigation */}
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
      />

      <main className="relative z-10">
        {/* Hero Section with Studioform Face Reveal & Typewriter Role */}
        <Hero theme={theme} />

        {/* Diagnose: How I Think */}
        <DiagnoseSection theme={theme} />

        {/* Cases Archive: TriageSphere, AUREVÉ & Novellier */}
        <CasesSection theme={theme} onOpenProject={(project) => setSelectedProject(project)} />

        {/* Field Experiences: Flex App Operations, Rise Above All, ICPC, IT Club */}
        <FieldExperiencesSection theme={theme} onOpenEvent={(event) => setSelectedEvent(event)} />

        {/* Interactive Toolbox: Draggable Stickers Box */}
        <ToolkitSection theme={theme} />

        {/* Contact & Resolved Stamp with Direct Inquiry Box */}
        <ContactSection theme={theme} />
      </main>

      {/* Event Slide Deck & Certificate Modal */}
      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onAvatarSpeak={handleAvatarSpeak}
      />

      {/* Project Architecture & Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        theme={theme}
        onClose={() => setSelectedProject(null)}
      />

      {/* 3D Animated Avatar Companion */}
      <AvatarCompanion
        theme={theme}
        currentSection={currentSection}
        customBubble={customAvatarBubble}
        onClearCustomBubble={() => setCustomAvatarBubble(null)}
      />
    </div>
  );
}

export default App;
