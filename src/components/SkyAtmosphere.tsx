import React, { useEffect, useRef } from 'react';

interface SkyAtmosphereProps {
  theme: 'dark' | 'light';
}

export const SkyAtmosphere: React.FC<SkyAtmosphereProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      // Ignore vertical-only minor height shifts from mobile Safari address bar collapse to prevent canvas wipe/flicker
      if (Math.abs(window.innerWidth - width) < 10 && Math.abs(window.innerHeight - height) < 140) {
        return;
      }
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Pre-load photographic cloud textures
    const cloudImgs: HTMLImageElement[] = [];
    ['/assets/clouds/cloud1.png', '/assets/clouds/cloud2.png', '/assets/clouds/cloud3.png'].forEach((src) => {
      const img = new Image();
      img.src = src;
      cloudImgs.push(img);
    });

    // Night stars (lightweight, scaled by device screen budget)
    const isMobile = window.innerWidth < 768;
    const starCount = isMobile ? 24 : 75;
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.4 + 0.4,
      alpha: Math.random(),
      speed: Math.random() * 0.015 + 0.005,
    }));

    // Drifting photorealistic cloud layers
    const clouds = [
      { imgIdx: 0, x: -80, y: height * 0.04, scale: 0.85, speed: 0.20, opacity: 0.55 },
      { imgIdx: 1, x: width * 0.35, y: height * 0.16, scale: 1.05, speed: 0.15, opacity: 0.65 },
      { imgIdx: 2, x: width * 0.75, y: height * 0.08, scale: 0.80, speed: 0.25, opacity: 0.50 },
      { imgIdx: 0, x: width * 0.1, y: height * 0.28, scale: 1.15, speed: 0.12, opacity: 0.45 },
    ];

    const render = () => {
      // Pause drawing when tab is hidden to save battery & CPU
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (theme === 'dark') {
        // Draw twinkling stars with constant fillStyle & hardware alpha (ZERO garbage collection strings)
        ctx.fillStyle = '#F1F95A';
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          s.alpha += s.speed;
          if (s.alpha > 1 || s.alpha < 0.2) s.speed = -s.speed;
          ctx.globalAlpha = Math.max(0, Math.min(1, s.alpha * 0.85));
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw clouds with hardware-accelerated globalAlpha (ZERO ctx.filter!)
      for (let i = 0; i < clouds.length; i++) {
        const cloud = clouds[i];
        cloud.x += cloud.speed;
        const img = cloudImgs[cloud.imgIdx];

        const w = (img?.width || 380) * cloud.scale;
        const h = (img?.height || 220) * cloud.scale;

        if (cloud.x > width + 80) {
          cloud.x = -w - 40;
        }

        if (img && img.complete && img.naturalWidth > 0) {
          ctx.globalAlpha = theme === 'dark' ? cloud.opacity * 0.18 : cloud.opacity * 0.65;
          ctx.drawImage(img, cloud.x, cloud.y, w, h);
        }
      }
      ctx.globalAlpha = 1.0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ width: '100vw', height: '100vh' }}
    />
  );
};
