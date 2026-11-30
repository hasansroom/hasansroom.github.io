import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if fine pointer (mouse, not touch)
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable = target.closest('a, button, [role="button"], input, .spotlight-card, [tabindex="0"]');
        setIsPointer(!!isClickable);
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  // Smooth trail for cursor
  useEffect(() => {
    let animId: number;
    const updateTrail = () => {
      setTrailingPos(prev => ({
        x: prev.x + (position.x - prev.x) * 0.2,
        y: prev.y + (position.y - prev.y) * 0.2,
      }));
      animId = requestAnimationFrame(updateTrail);
    };
    animId = requestAnimationFrame(updateTrail);
    return () => cancelAnimationFrame(animId);
  }, [position]);

  if (!isVisible) return null;

  return (
    <>
      {/* Precision Core Dot */}
      <div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-[#FF5555] dark:bg-[#F1F95A] pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.7 : isPointer ? 1.4 : 1})`,
        }}
      />

      {/* Trailing Ticket Badge Glow */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[99] transform -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${trailingPos.x}px`,
          top: `${trailingPos.y}px`,
        }}
      >
        <div
          className={`px-2 py-0.5 rounded-md border text-[9px] font-mono tracking-wider transition-all duration-200 flex items-center gap-1 ${
            isPointer
              ? 'bg-[#5332C9]/80 border-[#FF5555] text-[#FF5555] dark:border-[#F1F95A] dark:text-[#F1F95A] scale-110 shadow-[0_0_15px_rgba(255,85,85,0.5)] dark:shadow-[0_0_15px_rgba(241,249,90,0.5)]'
              : 'bg-[#1B1B20]/60 border-[#2C2C34] text-[#9A97A8] scale-90'
          }`}
        >
          <span>#001</span>
          {isPointer && <span className="text-[8px] text-white">OPEN</span>}
        </div>
      </div>
    </>
  );
};
