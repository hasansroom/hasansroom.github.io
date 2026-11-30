import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Award, Calendar, Users, MapPin, ExternalLink } from 'lucide-react';
import type { EventItem } from '../types';
import { sound } from '../utils/audio';

interface EventModalProps {
  event: EventItem | null;
  onClose: () => void;
  onAvatarSpeak: (message: string, subtext?: string) => void;
}

export const EventModal: React.FC<EventModalProps> = ({ event, onClose, onAvatarSpeak }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  if (!event) return null;

  // Combine event photos and certificates into slides
  const slides = [
    ...(event.photos || []).map((url) => ({ url, type: 'photo' as const, label: 'Event Photo' })),
    ...(event.certificates || []).map((url) => ({ url, type: 'certificate' as const, label: 'Official Certificate' })),
  ];

  const handleSlideChange = (index: number) => {
    sound.playClick();
    setActiveSlide(index);
    const slide = slides[index];
    if (slide?.type === 'photo') {
      onAvatarSpeak("Hey, don't look at my creepy face, it's not me!", "Live Event Operational Record");
    } else if (slide?.type === 'certificate') {
      onAvatarSpeak("Hey, nothing much, it's just a small thing, I hope you will like it.", "Accredited Certification Verified");
    }
  };

  const handleNext = () => {
    if (slides.length > 0) {
      handleSlideChange((activeSlide + 1) % slides.length);
    }
  };

  const handlePrev = () => {
    if (slides.length > 0) {
      handleSlideChange((activeSlide - 1 + slides.length) % slides.length);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overscroll-contain"
      onTouchMove={(e) => {
        // Prevent background page from scrolling when touching backdrop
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
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] bg-[var(--surface)] border border-[var(--border)] rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 overscroll-contain"
      >
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[var(--border)] bg-[var(--bg)]/70 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#FF5555]/15 text-[#FF5555] border border-[#FF5555]/30 dark:bg-[#5332C9]/20 dark:text-[#F1F95A] dark:border-[#5332C9]/30">
                FIELD RECORD
              </span>
              <span className="text-xs font-mono text-[var(--muted)] flex items-center gap-1">
                <Calendar size={12} /> {event.date}
              </span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold text-[var(--text-heading)] line-clamp-1">
              {event.title}
            </h3>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            aria-label="Close modal"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--surface)] border border-[var(--border)] hover:border-[#FF5555] flex items-center justify-center text-[var(--muted)] hover:text-[var(--text)] transition-all cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body / Slide Deck */}
        <div 
          className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-6"
          onTouchMove={(e) => e.stopPropagation()}
        >
          {slides.length > 0 ? (
            <div className="relative w-full h-[52vh] sm:h-[62vh] min-h-[300px] rounded-2xl overflow-hidden bg-black/95 border border-[var(--border)] group flex items-center justify-center p-2 sm:p-4">
              <img
                src={slides[activeSlide].url}
                alt={slides[activeSlide].label}
                className="max-w-full max-h-full object-contain filter contrast-105 select-none"
              />

              {/* View Full Resolution / PDF in New Tab */}
              <a
                href={slides[activeSlide].url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                aria-label="Open full resolution in new tab"
                className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 hover:bg-black/95 border border-white/20 text-[10px] sm:text-xs font-mono text-white/90 hover:text-white flex items-center gap-1.5 transition-all shadow-md backdrop-blur-md cursor-pointer z-10"
              >
                <span>Full Resolution</span>
                <ExternalLink size={12} />
              </a>

              {/* Prev / Next controls */}
              {slides.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    aria-label="Previous Slide"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-[#5332C9] transition-all opacity-80 group-hover:opacity-100 cursor-pointer z-10"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next Slide"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-[#5332C9] transition-all opacity-80 group-hover:opacity-100 cursor-pointer z-10"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Slide Counter & Label (Compact & Discreet) */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[10px] sm:text-xs font-mono text-white/80 flex items-center gap-1.5 shadow-sm z-10">
                <span>{slides[activeSlide].label}</span>
                <span className="text-[#FF5555] dark:text-[#F1F95A] font-bold">{activeSlide + 1}/{slides.length}</span>
              </div>
            </div>
          ) : (
            <div className="aspect-[16/9] w-full rounded-2xl bg-[var(--bg)] border border-[var(--border)] flex flex-col items-center justify-center text-center p-6 text-[var(--muted)]">
              <Award size={48} className="text-[#5332C9] mb-3" />
              <p className="font-mono text-sm text-[var(--text)]">Official Credentials On-File</p>
              <p className="text-xs text-[var(--muted)] max-w-sm mt-1">
                Physical credentials accredited by {event.organiser}.
              </p>
            </div>
          )}

          {/* Details & Role Description */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--muted)]">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-[#5332C9] dark:text-[#B8A6FF]" /> {event.organiser}
              </span>
              {event.attendees && (
                <span className="flex items-center gap-1.5">
                  <Users size={14} className="text-[#FF5555]" /> {event.attendees.toLocaleString()}+ Attendees
                </span>
              )}
            </div>

            <p className="text-sm text-[var(--text)] leading-relaxed">
              {event.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {event.tags.map((tag, i) => (
                <span key={i} className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-[var(--bg)] text-[var(--muted)] border border-[var(--border)]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
