import React from 'react';
import { Award, Calendar, MapPin, ExternalLink, Briefcase } from 'lucide-react';
import { siteContent } from '../data/content';
import type { EventItem } from '../types';
import { sound } from '../utils/audio';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface FieldExperiencesProps {
  theme?: 'dark' | 'light';
  onOpenEvent: (event: EventItem) => void;
}

export const FieldExperiencesSection: React.FC<FieldExperiencesProps> = ({ theme = 'dark', onOpenEvent }) => {
  const { ref: revealRef, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/60 dark:border-[var(--border)] z-10 relative">
      <div ref={revealRef} className="mb-12">
        <div 
          className={`flex items-center gap-2 mb-3 font-mono text-xs font-bold scroll-reveal ${isVisible ? 'is-revealed' : ''}`}
          style={{ color: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
        >
          <Briefcase size={14} />
          <span>FIELD EXPERIENCES & OPERATIONAL ROLES</span>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className={`text-3xl sm:text-5xl font-extrabold text-[var(--text-heading)] mb-2 scroll-reveal scroll-reveal-delay-1 ${isVisible ? 'is-revealed' : ''}`}>
              Field Experiences
            </h2>
            <div 
              className={`h-1 w-20 rounded-full mb-3 reveal-line-sweep ${isVisible ? 'is-revealed' : ''}`}
              style={{ backgroundColor: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
            />
            <p className={`text-slate-700 dark:text-zinc-200 font-medium text-sm sm:text-base max-w-xl scroll-reveal scroll-reveal-delay-2 ${isVisible ? 'is-revealed' : ''}`}>
              Live operational roles, customer operations at Flex App, summit coordination, and competitive problem-solving. Click any card to inspect credentials and event photos.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {siteContent.events.map((event) => (
          <div 
            key={event.id}
            onClick={() => {
              sound.playClick();
              onOpenEvent(event);
            }}
            className="spotlight-card rounded-3xl p-7 border border-[var(--border)] bg-[var(--surface)] flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-[#5332C9]/15 text-[#5332C9] dark:text-[#B8A6FF] border border-[#5332C9]/30 font-semibold">
                  {event.roleLabel}
                </span>
                <span 
                  className="text-xs font-mono flex items-center gap-1 font-semibold"
                  style={{ color: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
                >
                  <Calendar size={12} /> {event.date}
                </span>
              </div>

              <h3 className={`text-2xl font-bold text-[var(--text-heading)] mb-2 transition-colors ${
                theme === 'dark' ? 'group-hover:text-[#F1F95A]' : 'group-hover:text-[#FF5555]'
              }`}>
                {event.title}
              </h3>

              <div className="text-xs font-mono text-[var(--muted)] mb-4 flex items-center gap-1">
                <MapPin size={12} className="text-[#FF5555]" /> {event.organiser}
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed mb-6 line-clamp-3 font-sans">
                {event.description}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between">
              {event.hasCertificate ? (
                <span 
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold"
                  style={{ color: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
                >
                  <Award size={14} /> Official Credentials
                </span>
              ) : (
                <span className="text-xs font-mono text-[var(--muted)]">
                  Event Record
                </span>
              )}

              <span className="text-xs font-mono text-[var(--muted)] group-hover:text-[var(--text)] flex items-center gap-1 transition-colors">
                <span>View Deck ({((event.photos?.length || 0) + (event.certificates?.length || 0))} files)</span>
                <ExternalLink size={13} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
