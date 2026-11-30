import React from 'react';

interface ShieldNameProps {
  theme?: 'dark' | 'light';
  className?: string;
}

// 3D Isometric Faceted Shield Alphabet Glyphs
// Faithfully reconstructed from the user's reference image
// Coordinate space: each glyph is 60 units wide x 88 units tall with a central crease at X=30
const GLYPHS: Record<string, { light: string[]; shadow: string[] }> = {
  M: {
    light: [
      '0,4 17,4 17,74 0,65 0,4',
      '17,4 30,34 30,54 17,26 17,4',
    ],
    shadow: [
      '30,34 43,4 60,4 60,65 43,74 43,26 30,54 30,34',
    ],
  },
  O: {
    light: [
      '14,4 30,4 30,20 17,20 17,58 30,70 30,88 0,65 0,16 14,4',
    ],
    shadow: [
      '30,4 46,4 60,16 60,65 30,88 30,70 43,58 43,20 30,20 30,4',
    ],
  },
  H: {
    light: [
      '0,4 17,4 17,83 0,74 0,4',
      '17,37 30,37 30,51 17,51 17,37',
    ],
    shadow: [
      '43,4 60,4 60,74 43,83 43,4',
      '30,37 43,37 43,51 30,51 30,37',
    ],
  },
  A: {
    light: [
      '0,4 30,4 30,20 17,20 17,46 30,46 30,57 17,57 17,83 0,74 0,4',
    ],
    shadow: [
      '30,4 60,4 60,74 43,83 43,57 30,57 30,46 43,46 43,20 30,20 30,4',
    ],
  },
  D: {
    light: [
      '0,4 30,4 30,20 17,20 17,58 30,70 30,88 0,65 0,4',
    ],
    shadow: [
      '30,4 46,4 60,16 60,65 30,88 30,70 43,58 43,20 30,20 30,4',
    ],
  },
  S: {
    light: [
      '0,4 30,4 30,20 17,20 17,36 30,36 30,50 0,42 0,4',
      '0,65 30,65 30,88 11,80 0,72 0,65',
    ],
    shadow: [
      '30,4 46,4 60,16 60,20 43,20 30,20 30,4',
      '30,36 60,42 60,72 48,80 30,88 30,65 43,65 43,50 30,50 30,36',
    ],
  },
  N: {
    light: [
      '0,4 17,4 17,83 0,74 0,4',
      '17,4 30,34 30,54 17,26 17,4',
    ],
    shadow: [
      '30,34 43,54 43,4 60,4 60,74 43,83 43,74 30,54 30,34',
    ],
  },
};

export const ShieldName: React.FC<ShieldNameProps> = ({ theme = 'dark', className = '' }) => {
  const line1 = 'MOHAMMAD';
  const line2 = 'HASAN';

  const letterW = 60;
  const letterH = 88;
  const gap = 8;
  const lineGap = 16;

  const totalW = line1.length * (letterW + gap) - gap; // 8 * 68 - 8 = 536
  const totalH = letterH * 2 + lineGap; // 88 * 2 + 16 = 192

  // Color schemes for light & shadow facets
  const isDark = theme === 'dark';
  
  // MOHAMMAD colors
  const mohammadLight = isDark ? '#FFFFFF' : '#1E293B';
  const mohammadShadow = isDark ? '#B8BAC6' : '#475569';

  return (
    <div className={`relative ${className}`}>
      {/* Hidden text for screen readers & SEO */}
      <h1 className="sr-only">Mohammad Hasan</h1>

      <svg
        aria-hidden="true"
        viewBox={`0 0 ${totalW} ${totalH}`}
        className="w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[536px] h-auto select-none drop-shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
      >
        <defs>
          {/* HASAN Light Facet Gradient */}
          <linearGradient id="hasanShieldLight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8F78F0" />
            <stop offset="50%" stopColor="#B19EEF" />
            <stop offset="100%" stopColor="#FF7A7A" />
          </linearGradient>

          {/* HASAN Shadow Facet Gradient */}
          <linearGradient id="hasanShieldShadow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5332C9" />
            <stop offset="50%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#FF5555" />
          </linearGradient>
        </defs>

        {/* LINE 1: MOHAMMAD */}
        <g id="shield-mohammad">
          {line1.split('').map((char, idx) => {
            const glyph = GLYPHS[char];
            if (!glyph) return null;
            const offsetX = idx * (letterW + gap);
            return (
              <g key={`m-${idx}`} transform={`translate(${offsetX}, 0)`}>
                {glyph.light.map((pts, pi) => (
                  <polygon key={`l-${pi}`} points={pts} fill={mohammadLight} />
                ))}
                {glyph.shadow.map((pts, pi) => (
                  <polygon key={`s-${pi}`} points={pts} fill={mohammadShadow} />
                ))}
              </g>
            );
          })}
        </g>

        {/* LINE 2: HASAN */}
        <g id="shield-hasan" transform={`translate(0, ${letterH + lineGap})`}>
          {line2.split('').map((char, idx) => {
            const glyph = GLYPHS[char];
            if (!glyph) return null;
            const offsetX = idx * (letterW + gap);
            return (
              <g key={`h-${idx}`} transform={`translate(${offsetX}, 0)`}>
                {glyph.light.map((pts, pi) => (
                  <polygon key={`hl-${pi}`} points={pts} fill="url(#hasanShieldLight)" />
                ))}
                {glyph.shadow.map((pts, pi) => (
                  <polygon key={`hs-${pi}`} points={pts} fill="url(#hasanShieldShadow)" />
                ))}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};
