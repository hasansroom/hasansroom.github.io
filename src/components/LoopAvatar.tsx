import React, { useEffect, useRef, useState } from 'react';

interface LoopAvatarProps {
  theme: 'dark' | 'light';
  size?: number;
}

export const LoopAvatar: React.FC<LoopAvatarProps> = ({ theme, size = 40 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoDarkRef = useRef<HTMLVideoElement>(null);
  const videoLightRef = useRef<HTMLVideoElement>(null);
  const animIdRef = useRef<number | null>(null);
  const [isCanvasActive, setIsCanvasActive] = useState(false);

  const isDark = theme === 'dark';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let isRunning = true;

    const activeVideo = isDark ? videoDarkRef.current : videoLightRef.current;
    const inactiveVideo = isDark ? videoLightRef.current : videoDarkRef.current;

    if (inactiveVideo) {
      inactiveVideo.pause();
    }

    if (activeVideo) {
      activeVideo.play().catch(() => {});
    }

    const render = () => {
      if (!isRunning) return;

      const video = isDark ? videoDarkRef.current : videoLightRef.current;

      if (video && video.readyState >= 2 && !video.paused) {
        const cw = canvas.width;
        const ch = canvas.height;

        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(video, 0, 0, cw, ch);

        try {
          const frame = ctx.getImageData(0, 0, cw, ch);
          const data = frame.data;
          const len = data.length;

          if (isDark) {
            // Remove black background with smooth feathering
            for (let i = 0; i < len; i += 4) {
              const r = data[i];
              const g = data[i + 1];
              const b = data[i + 2];
              const maxBright = Math.max(r, g, b);

              if (maxBright < 10) {
                data[i + 3] = 0;
              } else if (maxBright < 34) {
                const factor = (maxBright - 10) / 24;
                data[i + 3] = Math.round(data[i + 3] * factor);
              }
            }
          } else {
            // Light mode: Sample corner pixel as dynamic background
            const bgR = data[0];
            const bgG = data[1];
            const bgB = data[2];

            const cx = cw / 2;
            const cy = ch / 2;
            const maxObjRad = cw * 0.38;
            const fadeRad = cw * 0.44;

            for (let i = 0; i < len; i += 4) {
              const r = data[i];
              const g = data[i + 1];
              const b = data[i + 2];

              const dr = r - bgR;
              const dg = g - bgG;
              const db = b - bgB;
              const dist = Math.sqrt(dr * dr + dg * dg + db * db);

              // Radial distance from center to fade outer drop-shadow
              const px = (i / 4) % cw;
              const py = Math.floor((i / 4) / cw);
              const distCenter = Math.hypot(px - cx, py - cy);

              let shadowFade = 1.0;
              if (distCenter > maxObjRad) {
                shadowFade = Math.max(0.0, Math.min(1.0, (fadeRad - distCenter) / (fadeRad - maxObjRad)));
              }

              if (dist < 20) {
                data[i + 3] = 0;
              } else if (dist < 42) {
                const factor = ((dist - 20) / 22) * shadowFade;
                data[i + 3] = Math.round(data[i + 3] * factor);
              } else if (shadowFade < 1.0) {
                data[i + 3] = Math.round(data[i + 3] * shadowFade);
              }
            }
          }

          ctx.putImageData(frame, 0, 0);
          if (!isCanvasActive) {
            setIsCanvasActive(true);
          }
        } catch {
          // If security or tainted canvas happens, fallback gracefully
          setIsCanvasActive(false);
        }
      }

      animIdRef.current = requestAnimationFrame(render);
    };

    animIdRef.current = requestAnimationFrame(render);

    return () => {
      isRunning = false;
      if (animIdRef.current) {
        cancelAnimationFrame(animIdRef.current);
      }
    };
  }, [isDark]);

  return (
    <div 
      className="relative flex items-center justify-center rounded-full overflow-hidden select-none"
      style={{ width: size, height: size }}
    >
      {/* Hidden processing videos */}
      <video
        ref={videoDarkRef}
        src="/assets/video/navbar-loop-dark.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className={isDark && !isCanvasActive ? 'w-full h-full object-cover' : 'hidden'}
        style={{ mixBlendMode: 'screen' }}
      />

      <video
        ref={videoLightRef}
        src="/assets/video/navbar-loop-light.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className={!isDark && !isCanvasActive ? 'w-full h-full object-cover' : 'hidden'}
      />

      {/* Real-time Chroma-Keyed Transparent Canvas */}
      <canvas
        ref={canvasRef}
        width={96}
        height={96}
        className={`w-full h-full object-contain pointer-events-none transition-opacity duration-300 ${
          isCanvasActive ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
