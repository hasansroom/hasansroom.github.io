import React from 'react';
import { X, ArrowUpRight, CheckCircle2, Clock, Layers, GraduationCap } from 'lucide-react';
import type { Project } from '../types';
import { sound } from '../utils/audio';

interface ProjectModalProps {
  project: Project | null;
  theme?: 'dark' | 'light';
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, theme = 'dark', onClose }) => {
  if (!project) return null;

  const chipBlock = project.departments
    ? { label: '5 Active Departments:', items: project.departments }
    : project.modules;

  const paragraphs = project.description
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overscroll-contain"
      onTouchMove={(e) => {
        if (e.target === e.currentTarget) {
          e.preventDefault();
        }
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          sound.playClick();
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[var(--surface)] border border-[var(--border)] rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 overscroll-contain">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 p-5 sm:p-6 border-b border-[var(--border)] bg-[var(--bg)]/70 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              {project.status === 'RESOLVED' ? (
                <span
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border"
                  style={{
                    backgroundColor: theme === 'dark' ? 'rgba(241, 249, 90, 0.15)' : 'rgba(255, 85, 85, 0.15)',
                    color: theme === 'dark' ? '#F1F95A' : '#FF5555',
                    borderColor: theme === 'dark' ? 'rgba(241, 249, 90, 0.4)' : 'rgba(255, 85, 85, 0.3)',
                  }}
                >
                  {project.statusLabel}
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border bg-[#5332C9]/20 text-[#5332C9] dark:text-[#B8A6FF] border-[#5332C9]/40">
                  {project.statusLabel}
                </span>
              )}

              {project.sla && (
                <span className="text-[11px] font-mono text-[#FF5555] flex items-center gap-1 font-semibold">
                  <Clock size={12} /> SLA: {project.sla.responseTime} / {project.sla.resolutionTime}
                </span>
              )}

              {project.badgeText && (
                <span className="text-[11px] font-mono text-[#5332C9] dark:text-[#B8A6FF] flex items-center gap-1 font-semibold">
                  <GraduationCap size={13} /> {project.badgeText}
                </span>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-heading)] truncate">
              {project.title}
            </h3>
            <p className="text-xs font-mono text-[var(--muted)] mt-0.5 truncate">
              {project.subtitle}
            </p>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            aria-label="Close project modal"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--surface)] border border-[var(--border)] hover:border-[#FF5555] flex items-center justify-center text-[var(--muted)] hover:text-[var(--text)] transition-all cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div
          className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-6"
          onTouchMove={(e) => e.stopPropagation()}
        >
          {/* Description paragraphs */}
          <div className="space-y-3 text-sm text-[var(--text)] leading-relaxed font-sans">
            {paragraphs.map((para, idx) => (
              <p key={idx} className="whitespace-pre-line">
                {para.replace(/\*\*/g, '')}
              </p>
            ))}
          </div>

          {/* Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg)]/70 border border-[var(--border)] space-y-2.5">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--muted)]">
                Key Highlights & Scope
              </div>
              <ul className="space-y-2">
                {project.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text)]">
                    <CheckCircle2
                      size={15}
                      className="shrink-0 mt-0.5"
                      style={{ color: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Core Modules / Departments */}
          {chipBlock && (
            <div className="p-4 rounded-2xl bg-[var(--bg)]/50 border border-[var(--border)]">
              <div className="text-[10px] font-mono text-[var(--muted)] uppercase tracking-wider mb-2.5 flex items-center gap-1.5 font-semibold">
                <Layers size={12} /> {chipBlock.label}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {chipBlock.items.map((item, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[var(--surface)] text-[var(--text)] border border-[var(--border)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Note banner if present */}
          {project.note && (
            <div className="px-4 py-3 rounded-xl bg-[#5332C9]/10 border border-[#5332C9]/30 text-xs font-mono text-[var(--text)] flex items-center gap-2.5">
              <span>{project.note.icon}</span>
              <span>{project.note.text}</span>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-[var(--bg)] text-[var(--muted)] border border-[var(--border)]"
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-[var(--border)] bg-[var(--bg)]/70 flex items-center justify-between gap-3 shrink-0">
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="px-4 py-2 rounded-xl text-xs font-mono border border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--border-hover)] transition-all cursor-pointer"
          >
            Close
          </button>

          {project.links[0] && project.links[0].type === 'live' ? (
            <a
              href={project.links[0].url}
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all shadow-md cursor-pointer"
              style={{
                backgroundColor: theme === 'dark' ? '#F1F95A' : '#FF5555',
                color: theme === 'dark' ? '#121214' : '#FFFFFF',
              }}
            >
              <span>Visit Live Platform</span>
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="text-xs font-mono text-[var(--muted)] italic">
              {project.links[0]?.label || 'Architecture In Progress'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
