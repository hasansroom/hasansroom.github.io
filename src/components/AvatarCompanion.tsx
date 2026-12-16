import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { X } from 'lucide-react';
import { siteContent } from '../data/content';
import { sound } from '../utils/audio';

interface AvatarCompanionProps {
  theme?: 'dark' | 'light';
  currentSection?: string;
  customBubble?: { message: string; subtext?: string } | null;
  onClearCustomBubble?: () => void;
}

export const AvatarCompanion: React.FC<AvatarCompanionProps> = ({ 
  theme = 'dark',
  currentSection = 'hero',
  customBubble,
  onClearCustomBubble,
}) => {
  // Safe & Calm UX: Speech bubble is strictly on-demand (never auto-pops up on scroll)
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [bubbleMessage, setBubbleMessage] = useState<string>('');
  const [bubbleSubtext, setBubbleSubtext] = useState<string>('');

  const mountRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<THREE.Group | null>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const gestureIndexRef = useRef(0);

  // Playful dialogue lines for the avatar
  const playfulLines = [
    { msg: "Hi! Welcome to my Triage Room! Let's eliminate some business leaks.", sub: "Hasan is waving hello!" },
    { msg: "Feel free to drag my skill stickers around in the toolbox below!", sub: "Interactive physics canvas" },
    { msg: "All systems operational — 0 SLA breaches reported today!", sub: "ITIL Dual-SLA Architecture" },
    { msg: "Check out my case studies above to see how I architect automated recovery!", sub: "TriageSphere, AUREVÉ & Novellier" },
    { msg: "Got an operational bottleneck? Drop me an inquiry in the dispatch box!", sub: "Direct dispatch inbox active" },
  ];

  // Update bubble text in sync with sections, but NEVER auto-popup on scroll!
  useEffect(() => {
    if (customBubble) {
      setBubbleMessage(customBubble.message);
      setBubbleSubtext(customBubble.subtext || '');
      setBubbleVisible(true);
      const timer = setTimeout(() => {
        setBubbleVisible(false);
        if (onClearCustomBubble) onClearCustomBubble();
      }, 3500);
      return () => clearTimeout(timer);
    } else {
      const secBubble = siteContent.avatar.find(b => b.section === currentSection) || siteContent.avatar[0];
      setBubbleMessage(secBubble.message);
      setBubbleSubtext(secBubble.subtext || '');
      // NO auto-opening on scroll — completely eliminates intrusive popups!
    }
  }, [currentSection, customBubble, onClearCustomBubble]);

  // If a bubble was opened on click, auto-dismiss it as soon as the user starts scrolling
  useEffect(() => {
    const handleScrollDismiss = () => {
      if (bubbleVisible) {
        setBubbleVisible(false);
      }
    };
    window.addEventListener('scroll', handleScrollDismiss, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollDismiss);
  }, [bubbleVisible]);

  // Three.js 3D Animated Character Setup
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 180;
    const height = container.clientHeight || 280;

    const scene = new THREE.Scene();
    
    // Perspective Camera: Mathematically framed to show Hasan's ENTIRE body including full styled hair, face, and shoes!
    // Visible vertical height is 2.41m, character height is 1.71m -> provides over 34cm of clear headroom above hair!
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.0, 3.5);
    camera.lookAt(0, 0.0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(1.8, 3.5, 3.0);
    scene.add(keyLight);

    // Dedicated Face Fill Light
    const faceFillLight = new THREE.DirectionalLight(0xffffff, 2.4);
    faceFillLight.position.set(0, 1.0, 3.8);
    scene.add(faceFillLight);

    // Dedicated Overhead Hair Highlight Light (Accentuates styled hair, tuft & volume)
    const hairHighlight = new THREE.DirectionalLight(0xffffff, 2.2);
    hairHighlight.position.set(0, 3.5, 1.2);
    scene.add(hairHighlight);

    const rimLight = new THREE.DirectionalLight(0x8f78f0, 1.8);
    rimLight.position.set(-2.5, 3.0, -2.5);
    scene.add(rimLight);

    let mixer: THREE.AnimationMixer | null = null;
    let model: THREE.Group | null = null;
    let isDisposed = false;

    // Load optimized animated GLB (1.43 MB)
    const loader = new GLTFLoader();
    loader.load(
      '/assets/avatar/hasan-walking.glb',
      (gltf) => {
        if (isDisposed) return;
        model = gltf.scene;
        modelRef.current = model;

        // Position model centered vertically at Y=0 (shoes at -0.81m, hair tip at +0.86m)
        // With camera viewing [-1.20m, +1.20m], there is 34.5cm of clear headroom above his hair!
        model.position.set(0, -0.86, 0);

        // Face slightly toward user
        model.rotation.y = 0.2;

        scene.add(model);

        // Play walking animation loop
        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model);
          mixerRef.current = mixer;
          const action = mixer.clipAction(gltf.animations[0]);
          action.setEffectiveTimeScale(0.85);
          action.play();
        }

        setIsLoading(false);
      },
      undefined,
      (err) => {
        console.warn('3D character load warning:', err);
        setIsLoading(false);
      }
    );

    // Track mouse to make character subtly face cursor
    let mouseX = 0;
    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      mouseX = (e.clientX - centerX) / (window.innerWidth / 2);
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Animation & Gesture Render Loop
    let clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const delta = clock.getDelta();

      if (mixer) {
        mixer.update(delta);
      }

      if (model) {
        // Natural subtle rotation towards mouse
        const targetRotY = 0.2 + mouseX * 0.35;
        model.rotation.y += (targetRotY - model.rotation.y) * 0.08;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const handleAvatarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playAvatarChime();

    const gIndex = gestureIndexRef.current % playfulLines.length;
    const currentLine = playfulLines[gIndex];
    gestureIndexRef.current++;

    setBubbleMessage(currentLine.msg);
    setBubbleSubtext(currentLine.sub);
    setBubbleVisible(true);

    // Auto-dismiss after 3.5 seconds
    setTimeout(() => {
      setBubbleVisible(false);
    }, 3500);
  };

  const bubbleAccent = theme === 'dark' ? '#F1F95A' : '#FF5555';

  return (
    <aside 
      aria-label="Interactive 3D Avatar Companion"
      className="fixed bottom-2 right-2 sm:bottom-4 sm:right-4 z-[70] flex flex-col items-end select-none pointer-events-auto"
    >
      {/* Speech Bubble (Appears Strictly On-Demand on Click/Tap) */}
      {bubbleVisible && (
        <div 
          role="status"
          aria-live="polite"
          className="mb-2 mr-1 sm:mb-3 sm:mr-4 max-w-[190px] sm:max-w-[290px] crystal-glass bg-white/95 dark:bg-[#1E1E24]/95 border sm:border-2 rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 shadow-[0_10px_25px_rgba(0,0,0,0.25)] backdrop-blur-2xl transition-all animate-in fade-in slide-in-from-bottom-2 duration-200 relative"
          style={{ borderColor: bubbleAccent }}
        >
          <div className="flex items-start justify-between gap-1.5">
            <p className="text-[11px] sm:text-xs font-semibold text-slate-900 dark:text-white leading-snug">
              "{bubbleMessage}"
            </p>
            <button
              onClick={() => {
                sound.playClick();
                setBubbleVisible(false);
                if (onClearCustomBubble) onClearCustomBubble();
              }}
              aria-label="Dismiss speech bubble"
              className="text-slate-400 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-white text-xs transition-colors p-0.5 cursor-pointer shrink-0"
            >
              <X size={13} />
            </button>
          </div>
          {bubbleSubtext && (
            <p 
              className="text-[9px] sm:text-[10px] mt-1 font-mono font-semibold"
              style={{ color: bubbleAccent }}
            >
              {bubbleSubtext}
            </p>
          )}

          {/* Speech bubble tail pointer */}
          <div 
            className="absolute -bottom-1.5 right-6 sm:right-9 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white dark:bg-[#1E1E24] border-r border-b sm:border-r-2 sm:border-b-2 transform rotate-45"
            style={{ borderColor: bubbleAccent }}
          />
        </div>
      )}

      {/* Subtle Desktop Hover Tooltip (Only when bubble is hidden) */}
      {!bubbleVisible && isHovered && (
        <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-black/85 dark:bg-[#1E1E24]/90 text-white border border-white/10 backdrop-blur-md mb-1.5 mr-2 shadow-xs transition-opacity animate-in fade-in duration-150 pointer-events-none">
          <span>💬</span>
          <span>Tap to talk</span>
        </div>
      )}

      {/* 3D Animated Character WebGL Viewport (Refined, proportional sizing) */}
      <div 
        onClick={handleAvatarClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative group cursor-pointer flex flex-col items-center"
        title="Tap Hasan to say Hi and see him gesture in 3D!"
      >
        <div 
          ref={mountRef}
          className="w-20 h-32 sm:w-44 sm:h-68 md:w-48 md:h-72 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.28)] transition-transform duration-200 active:scale-95"
        >
          {isLoading && (
            <div className="w-full h-full flex items-center justify-center">
              <div 
                className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-t-transparent rounded-full animate-spin"
                style={{ borderColor: bubbleAccent, borderTopColor: 'transparent' }}
              />
            </div>
          )}
        </div>

        {/* Live Active Dot in Green */}
        <span className="absolute bottom-1 right-2 sm:bottom-2 sm:right-3 w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#10B981] border sm:border-2 border-white dark:border-[#1E1E24] shadow-[0_0_8px_#10B981]" />
      </div>
    </aside>
  );
};
