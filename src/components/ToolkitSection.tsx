import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Wrench, X, Sparkles, Move } from 'lucide-react';
import { sound } from '../utils/audio';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ToolSticker {
  id: string;
  name: string;
  category: string;
  desc: string;
  image: string;
}

interface PhysicsBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotate: number;
  vRot: number;
  isDragging: boolean;
}

interface ToolkitSectionProps {
  theme?: 'dark' | 'light';
}

export const ToolkitSection: React.FC<ToolkitSectionProps> = ({ theme = 'dark' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const domRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bodiesRef = useRef<PhysicsBody[]>([]);
  const lastSoundTimeRef = useRef<number>(0);
  const { ref: revealRef, isVisible } = useScrollReveal();

  const [selectedTool, setSelectedTool] = useState<ToolSticker | null>(null);
  const accentColor = theme === 'dark' ? '#F1F95A' : '#FF5555';

  // 20 Curated Systems & Business Analyst Tools
  const stickers: ToolSticker[] = useMemo(() => [
    {
      id: 'excel',
      name: 'Microsoft Excel',
      category: 'Data Validation & Modeling',
      desc: 'Operational financial models, reconciliation sheets, automated pivot logic, and data audit templates.',
      image: '/assets/stickers/excel.png',
    },
    {
      id: 'powerbi',
      name: 'Microsoft Power BI',
      category: 'Executive Telemetry & BI',
      desc: 'Interactive operational dashboards, DAX queries, bottleneck tracking, and cross-department telemetry.',
      image: '/assets/stickers/powerbi.png',
    },
    {
      id: 'tableau',
      name: 'Tableau',
      category: 'Visual Data Discovery',
      desc: 'Multivariate business data visualizations, customer flow patterns, and trend heatmaps.',
      image: '/assets/stickers/tableau.png',
    },
    {
      id: 'python',
      name: 'Python',
      category: 'Analytics & Automation',
      desc: 'Data extraction, pandas cleaning pipelines, operational scripting, and anomaly triage algorithms.',
      image: '/assets/stickers/python.png',
    },
    {
      id: 'mysql',
      name: 'MySQL',
      category: 'Relational Database Architecture',
      desc: 'Schema normalisation, indexing optimization, complex joins, and transactional integrity audits.',
      image: '/assets/stickers/mysql.png',
    },
    {
      id: 'vscode',
      name: 'Visual Studio Code',
      category: 'Development Environment',
      desc: 'Primary workstation for system automation scripting, full-stack architecture, and workflow configs.',
      image: '/assets/stickers/vscode.png',
    },
    {
      id: 'github',
      name: 'Git & GitHub',
      category: 'Version Control & CI/CD',
      desc: 'Branch management, code review tracking, issue triage boards, and automated release actions.',
      image: '/assets/stickers/github.png',
    },
    {
      id: 'react',
      name: 'React',
      category: 'UI Architecture',
      desc: 'State-driven enterprise portals, real-time client monitors, and reusable atomic UI component systems.',
      image: '/assets/stickers/react.png',
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      category: 'Type-Safe Engineering',
      desc: 'Strict interface schemas, domain data models, and error-proof client-server contracts.',
      image: '/assets/stickers/typescript.png',
    },
    {
      id: 'postman',
      name: 'Postman & REST APIs',
      category: 'API Testing & Integration',
      desc: 'Automated endpoint testing, webhook verification, JSON schema validation, and SLA response benchmarking.',
      image: '/assets/stickers/postman.png',
    },
    {
      id: 'claude',
      name: 'Claude AI',
      category: 'AI Reasoning & Elicitation',
      desc: 'Deep requirements elicitation, workflow architecture edge-case analysis, and incident taxonomy design.',
      image: '/assets/stickers/claude.png',
    },
    {
      id: 'chatgpt',
      name: 'ChatGPT',
      category: 'LLM Operational Synthesis',
      desc: 'Synthetic test dataset generation, customer query classification, and system prompt tuning.',
      image: '/assets/stickers/chatgpt.png',
    },
    {
      id: 'gemini',
      name: 'Google Gemini',
      category: 'Multimodal Analysis',
      desc: 'Document intelligence, diagram parsing, multi-modal incident verification, and cross-channel extraction.',
      image: '/assets/stickers/gemini.png',
    },
    {
      id: 'n8n',
      name: 'n8n Workflow Automation',
      category: 'Orchestration & Webhooks',
      desc: 'Self-hosted workflow orchestration, multi-service automation, and event-driven incident queues.',
      image: '/assets/stickers/n8n.png',
    },
    {
      id: 'aws',
      name: 'AWS Cloud',
      category: 'Cloud Infrastructure',
      desc: 'Serverless functions, scalable object stores, IAM permissions governance, and database deployment.',
      image: '/assets/stickers/aws.png',
    },
    {
      id: 'lucidchart',
      name: 'Lucidchart & BPMN 2.0',
      category: 'Process Modeling',
      desc: 'Standardized swimlane process maps, decision gateways, current-state vs future-state architectures.',
      image: '/assets/stickers/lucidchart.png',
    },
    {
      id: 'stripe',
      name: 'Stripe',
      category: 'Payment Infrastructure & Ledger',
      desc: 'Checkout flow integration, webhook dispute reconciliation, and transactional revenue pipelines.',
      image: '/assets/stickers/stripe.png',
    },
    {
      id: 'supabase',
      name: 'Supabase',
      category: 'Realtime Backend & Auth',
      desc: 'PostgreSQL database hosting, Row-Level Security (RLS) policies, and realtime incident streams.',
      image: '/assets/stickers/supabase.png',
    },
    {
      id: 'office365',
      name: 'Microsoft 365 & Copilot',
      category: 'Enterprise Productivity',
      desc: 'Enterprise governance, collaborative documents, SharePoint repositories, and Copilot prompts.',
      image: '/assets/stickers/office365.png',
    },
    {
      id: 'nvidia',
      name: 'Nvidia Deep Learning Stack',
      category: 'AI Acceleration & Compute',
      desc: 'High-throughput local LLM inference, GPU acceleration benchmarking, and embeddings compute.',
      image: '/assets/stickers/nvidia.png',
    },
  ], []);

  // Pointer drag tracking state
  const dragTrackerRef = useRef<{
    index: number;
    pointerId: number;
    startX: number;
    startY: number;
    offsetX: number;
    offsetY: number;
    hasMoved: boolean;
    history: { x: number; y: number; time: number }[];
  } | null>(null);

  // Initialize and distribute physics bodies evenly across canvas
  const initBodies = () => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    const radius = width < 640 ? 25 : 28;

    const cols = width < 640 ? 4 : 5;
    const rows = Math.ceil(stickers.length / cols);
    const cellW = (width - 50) / cols;
    const cellH = (height - 50) / rows;

    bodiesRef.current = stickers.map((_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const baseX = 25 + col * cellW + cellW * 0.5;
      const baseY = 25 + row * cellH + cellH * 0.5;

      const offsetX = (Math.random() - 0.5) * (cellW * 0.28);
      const offsetY = (Math.random() - 0.5) * (cellH * 0.28);

      const angle = Math.random() * Math.PI * 2;
      const speed = 0.35 + Math.random() * 0.25; // gentle ambient float

      return {
        x: Math.max(radius, Math.min(width - radius, baseX + offsetX)),
        y: Math.max(radius, Math.min(height - radius, baseY + offsetY)),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius,
        rotate: (Math.random() - 0.5) * 20,
        vRot: (Math.random() - 0.5) * 0.25,
        isDragging: false,
      };
    });
  };

  // 60FPS Hardware-Accelerated Physics Simulation Loop (View-Optimized)
  useEffect(() => {
    initBodies();

    let animId: number = 0;
    let isVisible = false;

    const tick = () => {
      if (!isVisible) return;

      const container = containerRef.current;
      if (!container) {
        animId = requestAnimationFrame(tick);
        return;
      }

      const width = container.clientWidth;
      const height = container.clientHeight;
      const bodies = bodiesRef.current;
      const n = bodies.length;

      // 1. Position integration & wall collisions
      for (let i = 0; i < n; i++) {
        const b = bodies[i];
        if (b.isDragging) continue;

        // Position update
        b.x += b.vx;
        b.y += b.vy;
        b.rotate += b.vRot;

        // Friction / air damping: swipe velocities gracefully decelerate to floating drift
        b.vx *= 0.982;
        b.vy *= 0.982;
        b.vRot *= 0.985;

        // Ambient floating drift: stickers always keep gently floating
        const currentSpeed = Math.hypot(b.vx, b.vy);
        if (currentSpeed < 0.30) {
          const dir = currentSpeed > 0.05
            ? { x: b.vx / currentSpeed, y: b.vy / currentSpeed }
            : { x: Math.cos(b.rotate * (Math.PI / 180)), y: Math.sin(b.rotate * (Math.PI / 180)) };
          b.vx += dir.x * 0.035 + (Math.random() - 0.5) * 0.04;
          b.vy += dir.y * 0.035 + (Math.random() - 0.5) * 0.04;
        }

        // Velocity cap for stability
        const maxSpeed = 14;
        if (currentSpeed > maxSpeed) {
          b.vx = (b.vx / currentSpeed) * maxSpeed;
          b.vy = (b.vy / currentSpeed) * maxSpeed;
        }

        // Bouncy wall boundaries (restitution = 0.85)
        const r = b.radius;
        const restitution = 0.85;

        if (b.x - r < 0) {
          b.x = r;
          b.vx = Math.abs(b.vx) * restitution;
          b.vRot += (Math.random() - 0.5) * 0.35;
        } else if (b.x + r > width) {
          b.x = width - r;
          b.vx = -Math.abs(b.vx) * restitution;
          b.vRot += (Math.random() - 0.5) * 0.35;
        }

        if (b.y - r < 0) {
          b.y = r;
          b.vy = Math.abs(b.vy) * restitution;
          b.vRot += (Math.random() - 0.5) * 0.35;
        } else if (b.y + r > height) {
          b.y = height - r;
          b.vy = -Math.abs(b.vy) * restitution;
          b.vRot += (Math.random() - 0.5) * 0.35;
        }
      }

      // 2. Sticker-to-Sticker Elastic Bouncing & Pushing
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const bi = bodies[i];
          const bj = bodies[j];

          const dx = bj.x - bi.x;
          const dy = bj.y - bi.y;
          const dist = Math.hypot(dx, dy);
          const minDist = bi.radius + bj.radius;

          if (dist < minDist && dist > 0.001) {
            const overlap = (minDist - dist);
            const nx = dx / dist;
            const ny = dy / dist;

            // Physical separation so stickers never intersect or clip
            if (bi.isDragging && !bj.isDragging) {
              // Pushing action: dragged sticker pushes the target sticker forward!
              bj.x += nx * overlap;
              bj.y += ny * overlap;
            } else if (!bi.isDragging && bj.isDragging) {
              bi.x -= nx * overlap;
              bi.y -= ny * overlap;
            } else {
              bi.x -= nx * overlap * 0.5;
              bi.y -= ny * overlap * 0.5;
              bj.x += nx * overlap * 0.5;
              bj.y += ny * overlap * 0.5;
            }

            // Relative velocity along collision normal
            const rvx = bi.vx - bj.vx;
            const rvy = bi.vy - bj.vy;
            const velAlongNormal = rvx * nx + rvy * ny;

            // Elastic bounce impulse transfer
            if (velAlongNormal > 0) {
              const restitution = 0.88;
              const impulse = (1 + restitution) * velAlongNormal * 0.5;

              if (!bi.isDragging) {
                bi.vx -= impulse * nx;
                bi.vy -= impulse * ny;
                bi.vRot += (Math.random() - 0.5) * 0.5;
              }
              if (!bj.isDragging) {
                bj.vx += impulse * nx;
                bj.vy += impulse * ny;
                bj.vRot += (Math.random() - 0.5) * 0.5;
              }

              // Subtle tactile sound on vigorous sticker collisions (throttled)
              const now = performance.now();
              if (velAlongNormal > 3.5 && now - lastSoundTimeRef.current > 250) {
                sound.playHover();
                lastSoundTimeRef.current = now;
              }
            }
          }
        }
      }

      // 3. Render directly via translate3d to avoid React render cycle overhead
      for (let i = 0; i < n; i++) {
        const el = domRefs.current[i];
        if (el) {
          const b = bodies[i];
          el.style.transform = `translate3d(${b.x - b.radius}px, ${b.y - b.radius}px, 0px) rotate(${b.rotate}deg)`;
        }
      }

      animId = requestAnimationFrame(tick);
    };

    // Off-thread visibility observer: pause 20-element DOM updates when off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            cancelAnimationFrame(animId);
            animId = requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.05 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    const handleResize = () => {
      initBodies();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [stickers]);

  // Pointer Handlers: Interactive swipe physics & gentle pushing
  const handlePointerDown = (index: number, e: React.PointerEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const pointerX = e.clientX - rect.left;
    const pointerY = e.clientY - rect.top;

    const b = bodiesRef.current[index];
    if (!b) return;

    dragTrackerRef.current = {
      index,
      pointerId: e.pointerId,
      startX: pointerX,
      startY: pointerY,
      offsetX: pointerX - b.x,
      offsetY: pointerY - b.y,
      hasMoved: false,
      history: [{ x: pointerX, y: pointerY, time: performance.now() }],
    };

    b.isDragging = true;
    b.vx = 0;
    b.vy = 0;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const dt = dragTrackerRef.current;
    if (!dt || dt.index === -1) return;

    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const pointerX = e.clientX - rect.left;
    const pointerY = e.clientY - rect.top;
    const now = performance.now();

    const dist = Math.hypot(pointerX - dt.startX, pointerY - dt.startY);
    if (dist > 5) {
      dt.hasMoved = true;
    }

    dt.history.push({ x: pointerX, y: pointerY, time: now });
    if (dt.history.length > 5) dt.history.shift();

    const b = bodiesRef.current[dt.index];
    if (b) {
      const width = container.clientWidth;
      const height = container.clientHeight;
      b.x = Math.max(b.radius, Math.min(width - b.radius, pointerX - dt.offsetX));
      b.y = Math.max(b.radius, Math.min(height - b.radius, pointerY - dt.offsetY));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const dt = dragTrackerRef.current;
    if (!dt || dt.index === -1) return;

    const idx = dt.index;
    const b = bodiesRef.current[idx];

    if (b) {
      b.isDragging = false;

      // If clicked without substantial dragging, inspect the tool
      if (!dt.hasMoved) {
        sound.playClick();
        setSelectedTool((prev) => (prev?.id === stickers[idx].id ? prev : stickers[idx]));
      } else {
        // Calculate dynamic swipe release velocity
        if (dt.history.length >= 2) {
          const oldest = dt.history[0];
          const newest = dt.history[dt.history.length - 1];
          const deltaT = Math.max(16, newest.time - oldest.time);
          const rawVx = ((newest.x - oldest.x) / deltaT) * 16;
          const rawVy = ((newest.y - oldest.y) / deltaT) * 16;

          // Velocity directly proportional to swipe power
          b.vx = Math.max(-14, Math.min(14, rawVx));
          b.vy = Math.max(-14, Math.min(14, rawVy));
          b.vRot = Math.max(-2, Math.min(2, (rawVx + rawVy) * 0.1));

          const swipePower = Math.hypot(b.vx, b.vy);
          if (swipePower > 4.5) {
            sound.playBounce();
          }
        }
      }
    }

    try {
      e.currentTarget.releasePointerCapture(dt.pointerId);
    } catch {}

    dragTrackerRef.current = null;
  };

  return (
    <section id="toolkit" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/60 dark:border-[var(--border)] z-10 relative">
      {/* Header with Fluid Editorial Scroll Reveal */}
      <div ref={revealRef} className="mb-6">
        <div 
          className={`flex items-center gap-2 mb-2.5 font-mono text-xs font-bold scroll-reveal ${isVisible ? 'is-revealed' : ''}`}
          style={{ color: accentColor }}
        >
          <Wrench size={14} />
          <span>INTERACTIVE TOOLBOX & STICKERS</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h2 className={`text-2xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-heading)] mb-1.5 scroll-reveal scroll-reveal-delay-1 ${isVisible ? 'is-revealed' : ''}`}>
              Here's my toolbox!
            </h2>
            <div 
              className={`h-1 w-20 rounded-full mb-2.5 reveal-line-sweep ${isVisible ? 'is-revealed' : ''}`}
              style={{ backgroundColor: accentColor }}
            />
            <p className={`text-[var(--muted)] font-mono text-xs sm:text-sm tracking-wider uppercase scroll-reveal scroll-reveal-delay-2 ${isVisible ? 'is-revealed' : ''}`}>
              Push & swipe the skill stickers around or tap any sticker to inspect how I deploy it. Enjoy!
            </p>
          </div>

          <div className={`flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400 bg-white/70 dark:bg-black/40 px-3 py-1 rounded-full border border-slate-200 dark:border-white/10 backdrop-blur-md shadow-xs shrink-0 self-start md:self-auto scroll-reveal scroll-reveal-delay-3 ${isVisible ? 'is-revealed' : ''}`}>
            <Move size={12} style={{ color: accentColor }} />
            <span>Elastic Collisions · Swipe to Fling</span>
          </div>
        </div>
      </div>

      {/* 
        ========================================================================
        1. The Interactive Physics Canvas Box (Apple Crystal Glass)
           - Slightly thinner height: h-[370px] sm:h-[390px] md:h-[410px]
           - 100% unobstructed: stickers float and bounce freely
           - Touching a sticker pushes others with physical momentum
           - No overlays blocking the interactive field!
        ========================================================================
      */}
      <div
        ref={containerRef}
        className="relative w-full h-[370px] sm:h-[390px] md:h-[410px] rounded-2xl sm:rounded-3xl crystal-glass bg-white/45 dark:bg-[#14141A] border border-white/80 dark:border-[#2A2A38] shadow-[0_15px_40px_rgba(14,165,233,0.08)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.6)] backdrop-blur-2xl overflow-hidden select-none touch-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(14, 165, 233, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(14, 165, 233, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
        }}
      >
        {stickers.map((stk, index) => {
          const isSelected = selectedTool?.id === stk.id;

          return (
            <div
              key={stk.id}
              ref={(el) => { domRefs.current[index] = el; }}
              onPointerDown={(e) => handlePointerDown(index, e)}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`absolute top-0 left-0 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center cursor-grab active:cursor-grabbing select-none will-change-transform rounded-2xl transition-shadow ${
                isSelected
                  ? 'ring-2 ring-offset-2 ring-[#5332C9] dark:ring-[#F1F95A] z-40'
                  : 'z-20'
              }`}
              style={{
                filter: isSelected
                  ? 'drop-shadow(0 10px 20px rgba(83,50,201,0.5))'
                  : 'drop-shadow(0 5px 12px rgba(0,0,0,0.20))',
              }}
            >
              <img
                src={stk.image}
                alt={stk.name}
                className="w-full h-full object-contain pointer-events-none select-none p-0.5 transform transition-transform hover:scale-110 active:scale-95"
                draggable={false}
              />
            </div>
          );
        })}
      </div>

      {/* 
        ========================================================================
        2. Tool Details Inspection Dock (Compact, Zero-Flicker Underneath Canvas)
           - Permanently mounted container: zero double-flicker on sticker clicks!
           - Sleek, compact height: tailored for both desktop and mobile
        ========================================================================
      */}
      <div
        className="mt-4 p-4 sm:p-5 rounded-2xl crystal-glass bg-white/75 dark:bg-[#1A1A23]/90 border transition-all duration-200 backdrop-blur-xl shadow-md min-h-[96px] flex flex-col justify-center"
        style={{
          borderColor: selectedTool ? accentColor : 'rgba(255, 255, 255, 0.25)',
        }}
      >
        {selectedTool ? (
          <div key={selectedTool.id} className="transition-opacity duration-150 animate-fadeIn">
            <div className="flex items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 p-1.5 rounded-xl bg-white/90 dark:bg-black/50 border border-slate-200 dark:border-white/10 flex items-center justify-center shadow-xs">
                  <img
                    src={selectedTool.image}
                    alt={selectedTool.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="font-mono text-[9px] sm:text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border shrink-0"
                      style={{
                        color: accentColor,
                        borderColor: accentColor,
                        backgroundColor: theme === 'dark' ? 'rgba(241, 249, 90, 0.12)' : 'rgba(255, 85, 85, 0.12)',
                      }}
                    >
                      {selectedTool.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
                      {selectedTool.name}
                    </h3>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedTool(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                title="Close inspection"
              >
                <X size={15} />
              </button>
            </div>

            <p className="text-xs sm:text-[13px] text-slate-700 dark:text-zinc-300 leading-relaxed font-sans line-clamp-3 sm:line-clamp-2">
              {selectedTool.desc}
            </p>

            <div
              className="mt-2 pt-2 border-t border-slate-200/60 dark:border-white/10 text-[9px] sm:text-[10px] font-mono flex items-center gap-1.5 font-semibold"
              style={{ color: theme === 'dark' ? '#F1F95A' : '#5332C9' }}
            >
              <Sparkles size={11} />
              <span>Operational Systems Asset · Integrated in Hasan's Triage Architecture</span>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400 text-center py-2">
            <Sparkles size={14} style={{ color: accentColor }} />
            <span>
              <strong>Interactive Toolbox:</strong> Tap or fling any skill sticker above to inspect operational systems, workflows, and triage models.
            </span>
          </div>
        )}
      </div>
    </section>
  );
};
