import React, { useEffect, useRef } from 'react';

// ============================================================================
// WebGL Shaders for "Liquid Pool" Effect
// ============================================================================

const vsSource = /* glsl */ `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = (a_pos + 1.0) * 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const fsSource = /* glsl */ `
precision mediump float;

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
uniform float u_hover;
uniform sampler2D u_texture;
uniform float u_imageAspect;

varying vec2 v_uv;

// 2D Value Noise for organic variation
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

// Helpers
float luminance(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

vec3 adjustSaturation(vec3 c, float amount) {
  return mix(vec3(luminance(c)), c, amount);
}

// Cover UV: maps image to fill container preserving aspect ratio without distortion
vec2 coverUv(vec2 uv) {
  float containerAspect = u_resolution.x / u_resolution.y;
  float imgAspect = u_imageAspect > 0.0 ? u_imageAspect : containerAspect;
  vec2 corrected = uv;
  if (imgAspect > containerAspect) {
    float scale = containerAspect / imgAspect;
    corrected.x = uv.x * scale + (1.0 - scale) * 0.5;
  } else {
    float scale = imgAspect / containerAspect;
    corrected.y = uv.y * scale + (1.0 - scale) * 0.5;
  }
  return clamp(corrected, vec2(0.001), vec2(0.999));
}

void main() {
  // Aspect-corrected distance calculations
  float aspect = u_resolution.x / u_resolution.y;
  vec2 auv = v_uv;
  auv.x *= aspect;
  vec2 amouse = u_mouse;
  amouse.x *= aspect;

  vec2 diff = auv - amouse;
  float dist = length(diff);
  vec2 dir = dist > 0.0001 ? normalize(diff) : vec2(0.0);
  vec2 tangent = vec2(-dir.y, dir.x);

  // Softness = 0.52 (Medium hover radius)
  float influence = smoothstep(0.52, 0.0, dist) * u_hover;

  // 4. Ripple: sin(dist * rippleFreq - time * rippleSpeed)
  // rippleFreq = 20.0, rippleSpeed = 3.0
  float ripple = sin(dist * 20.0 - u_time * 3.0);

  // 1. Radial warp: dir * influence * (amplitude + ripple * amplitude)
  // amplitude = 0.03
  float amplitude = 0.03;
  vec2 radialWarp = dir * influence * (amplitude + ripple * amplitude);

  // 2. Tangential swirl: tangent * influence * swirl * ripple
  float swirl = 0.018;
  vec2 swirlWarp = tangent * influence * swirl * ripple;

  // 3. Noise displacement: vec2(n1-0.5, n2-0.5) * influence * noiseAmp
  // noiseAmp = 0.03
  float noiseAmp = 0.03;
  float n1 = noise(v_uv * 10.0 + u_time * 0.4);
  float n2 = noise(v_uv * 10.0 - u_time * 0.4 + 43.12);
  vec2 noiseDisp = vec2(n1 - 0.5, n2 - 0.5) * influence * noiseAmp;

  // 5. Zoom: slight magnification via mix(uv, mouse + (uv-mouse) * (1-zoom), influence)
  float zoom = 0.038;
  vec2 zoomedUv = mix(v_uv, u_mouse + (v_uv - u_mouse) * (1.0 - zoom), influence);

  // Apply distortion to UV before coverUv
  vec2 warpedUv = zoomedUv + radialWarp + swirlWarp + noiseDisp;

  // Sample texture with coverUv
  vec4 color = texture2D(u_texture, coverUv(warpedUv));

  // 6. Highlight: color += vec3(1.0) * highlight * influence
  // highlight = 0.22 (Visible bright center with gentle watery ripple shimmer)
  float highlight = 0.22;
  float high = highlight * influence * (0.6 + 0.4 * ripple);
  color.rgb += vec3(1.0) * high;

  gl_FragColor = color;
}
`;

export interface LiquidPoolProps {
  src?: string;
  theme?: 'dark' | 'light';
  className?: string;
}

export const LiquidPool: React.FC<LiquidPoolProps> = ({
  src = '/assets/celestial-sky-hd.jpg',
  theme = 'light',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Strictly active in light mode
    if (theme !== 'light') return;

    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) return;

    // Shader creation helper
    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const vs = createShader(gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl.FRAGMENT_SHADER, fsSource);
    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('Program link error:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Quad geometry: two triangles covering clip space
    const quadVertices = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, quadVertices, gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uHover = gl.getUniformLocation(program, 'u_hover');
    const uTexture = gl.getUniformLocation(program, 'u_texture');
    const uImageAspect = gl.getUniformLocation(program, 'u_imageAspect');

    // Load texture
    let imageAspect = 1.0;
    const texture = gl.createTexture()!;
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    // Placeholder 1x1 white texture while image loads
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([244, 248, 253, 255])
    );

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      imageAspect = img.naturalWidth / img.naturalHeight;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    };

    // Resize handling with DPR scaling
    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    // Mouse & Touch Tracking with separate target and smoothed variables
    let targetX = 0.5,
      targetY = 0.5;
    let mouseX = 0.5,
      mouseY = 0.5;
    let targetHover = 0.0;
    let hover = 0.0;

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e && e.touches.length > 0 ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e && e.touches.length > 0 ? e.touches[0].clientY : (e as MouseEvent).clientY;

      const rect = container.getBoundingClientRect();
      targetX = (clientX - rect.left) / rect.width;
      targetY = 1.0 - (clientY - rect.top) / rect.height; // flip Y
      targetHover = 1.0;
    };

    const onPointerLeave = () => {
      targetHover = 0.0;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchstart', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerLeave, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });

    // Render loop
    const startTime = performance.now();
    let animId = 0;
    let isRunning = true;

    const render = () => {
      if (!isRunning) return;

      const now = performance.now();
      const elapsed = (now - startTime) * 0.001;

      // Smoothed cursor & hover interpolation (as specified in prompt)
      mouseX += (targetX - mouseX) * 0.08;
      mouseY += (targetY - mouseY) * 0.08;
      hover += (targetHover - hover) * 0.07;

      gl.useProgram(program);

      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouseX, mouseY);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uHover, hover);
      gl.uniform1f(uImageAspect, imageAspect);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(uTexture, 0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      isRunning = false;
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchstart', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerLeave);
      document.removeEventListener('mouseleave', onPointerLeave);

      gl.deleteBuffer(buffer);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [src, theme]);

  if (theme !== 'light') {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 pointer-events-none z-[1] overflow-hidden ${className}`}
      style={{ touchAction: 'none' }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
};

// Aliased export for seamless drop-in
export const WaterRipples = LiquidPool;
