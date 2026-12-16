import React from 'react';
import { ArrowUpRight, ShieldAlert, Clock, Layers, GraduationCap } from 'lucide-react';
import { siteContent } from '../data/content';
import type { Project } from '../types';
import { sound } from '../utils/audio';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface CasesSectionProps {
  theme?: 'dark' | 'light';
  onOpenProject?: (project: Project) => void;
}

export const CasesSection: React.FC<CasesSectionProps> = ({ theme = 'dark', onOpenProject }) => {
  const [activeProjectId, setActiveProjectId] = React.useState<string | null>(null);
  const { ref: revealRef, isVisible } = useScrollReveal();

  // Display all flagship projects ordered sequentially (TriageSphere, AUREVÉ, Novellier)
  const caseProjects = [...siteContent.projects]
    .filter((p) => p.flagship)
    .sort((a, b) => a.order - b.order);

  return (
    <section id="cases" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/60 dark:border-[var(--border)] z-10 relative">
      <div ref={revealRef} className="mb-16">
        <div className={`flex items-center gap-2 mb-3 font-mono text-xs text-[#FF5555] font-bold scroll-reveal ${isVisible ? 'is-revealed' : ''}`}>
          <ShieldAlert size={14} />
          <span>PROJECTS & SYSTEMS ARCHITECTURE</span>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className={`text-3xl sm:text-5xl font-extrabold text-[var(--text-heading)] mb-2 scroll-reveal scroll-reveal-delay-1 ${isVisible ? 'is-revealed' : ''}`}>
              Systems & Case Studies
            </h2>
            <div 
              className={`h-1 w-20 rounded-full mb-3 reveal-line-sweep ${isVisible ? 'is-revealed' : ''}`}
              style={{ backgroundColor: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
            />
            <p className={`text-slate-700 dark:text-zinc-200 font-medium text-sm sm:text-base max-w-xl scroll-reveal scroll-reveal-delay-2 ${isVisible ? 'is-revealed' : ''}`}>
              Autonomous AI triage platforms, personalized luxury gifting systems, and headless commerce architectures designed to eliminate friction. Click any case to inspect full architecture.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {caseProjects.map((project) => {
          const isProjectActive = activeProjectId === project.id;
          const chipBlock = project.departments
            ? { label: '5 Active Departments:', items: project.departments }
            : project.modules;

          return (
            <div
              key={project.id}
              onClick={() => {
                sound.playClick();
                setActiveProjectId(project.id);
                if (onOpenProject) {
                  onOpenProject(project);
                }
              }}
              className="spotlight-card rounded-3xl p-7 sm:p-8 border border-[var(--border)] bg-[var(--surface)] flex flex-col justify-between cursor-pointer group transition-all"
              style={{
                borderColor: isProjectActive ? (theme === 'dark' ? '#F1F95A' : '#FF5555') : undefined,
              }}
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-6">
                  {project.status === 'RESOLVED' ? (
                    <span 
                      className="text-[10px] font-mono font-bold px-3 py-1 rounded-full border"
                      style={{
                        backgroundColor: theme === 'dark' ? 'rgba(241, 249, 90, 0.15)' : 'rgba(255, 85, 85, 0.15)',
                        color: theme === 'dark' ? '#F1F95A' : '#FF5555',
                        borderColor: theme === 'dark' ? 'rgba(241, 249, 90, 0.4)' : 'rgba(255, 85, 85, 0.3)',
                      }}
                    >
                      {project.statusLabel}
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full border bg-[#5332C9]/20 text-[#5332C9] dark:text-[#B8A6FF] border-[#5332C9]/40">
                      {project.statusLabel}
                    </span>
                  )}

                  {project.sla ? (
                    <span className="text-[10px] font-mono text-[#FF5555] flex items-center gap-1 font-semibold">
                      <Clock size={12} /> SLA: {project.sla.responseTime}
                    </span>
                  ) : project.badgeText ? (
                    <span className="text-[10px] font-mono text-[#5332C9] dark:text-[#B8A6FF] flex items-center gap-1 font-semibold">
                      <GraduationCap size={12} /> {project.badgeText}
                    </span>
                  ) : null}
                </div>

                {/* Title & Subtitle */}
                <div className="text-[11px] font-mono text-[var(--muted)] mb-1">
                  {project.subtitle}
                </div>
                <h3 
                  className={`text-2xl sm:text-3xl font-bold mb-3 transition-colors ${
                    isProjectActive
                      ? (theme === 'dark' ? 'text-[#F1F95A]' : 'text-[#FF5555]')
                      : (theme === 'dark' ? 'text-white group-hover:text-[#F1F95A]' : 'text-slate-900 group-hover:text-[#FF5555]')
                  }`}
                  style={{
                    color: isProjectActive ? (theme === 'dark' ? '#F1F95A' : '#FF5555') : undefined,
                  }}
                >
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed mb-6 font-sans">
                  {project.summary}
                </p>

              {/* Department / Architecture Chips */}
              {chipBlock && (
                <div className="mb-6 p-4 rounded-2xl bg-white/70 dark:bg-[var(--bg)] border border-slate-200 dark:border-[var(--border)]">
                  <div className="text-[10px] font-mono text-[var(--muted)] uppercase tracking-wider mb-2 flex items-center gap-1 font-semibold">
                    <Layers size={12} /> {chipBlock.label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {chipBlock.items.map((d, i) => (
                      <span key={i} className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--surface)] text-slate-800 dark:text-[var(--text)] border border-slate-200 dark:border-[var(--border)] shadow-xs">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer with Tags and Action Link */}
            <div className="pt-6 border-t border-[var(--border)] flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((t, i) => (
                  <span key={i} className="text-[9px] font-mono px-2 py-0.5 rounded bg-[var(--bg)] text-[var(--muted)]">
                    {t.label}
                  </span>
                ))}
              </div>

              {project.links[0] && project.links[0].type === 'live' ? (
                <a
                  href={project.links[0].url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => {
                    e.stopPropagation();
                    sound.playClick();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-mono font-bold hover:underline shrink-0"
                  style={{ color: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
                >
                  <span>{project.links[0].label}</span>
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <span className="text-[10px] font-mono text-[var(--muted)] italic shrink-0">
                  Architecture In Progress
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
    </section>
  );
};
