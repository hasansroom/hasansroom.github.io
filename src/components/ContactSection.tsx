import React, { useState } from 'react';
import { Mail, Check, Copy, FileText, ArrowUpRight, Send, User, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { siteContent } from '../data/content';
import { sound } from '../utils/audio';
import { FaceRating } from './FaceRating';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ContactSectionProps {
  theme?: 'dark' | 'light';
}

export const ContactSection: React.FC<ContactSectionProps> = ({ theme = 'dark' }) => {
  const { ref: revealRef, isVisible } = useScrollReveal();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [message, setMessage] = useState('');
  const [experienceRating, setExperienceRating] = useState<number>(4.5);
  const [ratingLabel, setRatingLabel] = useState<string>('🤩 Exceptional / Happy');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const contactLinks = siteContent.config.contact;
  const directEmail = contactLinks[0].label;

  const handleCopyEmail = () => {
    sound.playSuccess();
    navigator.clipboard.writeText(directEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);

    confetti({
      particleCount: 25,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#FF5555', '#5332C9', '#F1F95A'],
    });
  };

  const handleSendInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '0df5431a-f714-4bfe-9d86-11d046c9f312',
          name: name,
          email: inquiryEmail,
          message: message,
          experience_rating: `${experienceRating.toFixed(1)}/5.0 (${ratingLabel})`,
          subject: `Fast Dispatch Inquiry from ${name || 'Prospective Partner'}`,
          from_name: `${name || 'Portfolio Visitor'} via Hasan's Triage Room`,
        }),
      });

      const data = await response.json();

      if (data.success) {
        sound.playStamp();
        confetti({
          particleCount: 45,
          spread: 75,
          origin: { y: 0.7 },
          colors: ['#FF5555', '#5332C9', '#F1F95A', '#FFFFFF'],
        });

        setSent(true);
        setSubmitStatus('success');
        setName('');
        setInquiryEmail('');
        setMessage('');
        setExperienceRating(4.5);
        setRatingLabel('🤩 Exceptional / Happy');

        setTimeout(() => {
          setSent(false);
          setSubmitStatus('idle');
        }, 6000);
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err) {
      console.error('Submission error:', err);
      setSubmitStatus('error');
      // Graceful fallback to mail client if network drops
      const subject = encodeURIComponent(`Triage Inquiry from ${name || 'Prospective Partner'}`);
      const body = encodeURIComponent(
        `Sender Name: ${name}\nSender Email: ${inquiryEmail}\nExperience Rating: ${experienceRating.toFixed(1)}/5.0 (${ratingLabel})\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:${directEmail}?subject=${subject}&body=${body}`;
    } finally {
      setIsSubmitting(false);
    }
  };

  const accentColor = theme === 'dark' ? '#F1F95A' : '#FF5555';

  return (
    <section id="contact" className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/60 dark:border-[var(--border)] z-10 relative">
      <div className="relative rounded-3xl p-5 sm:p-10 lg:p-14 crystal-glass bg-white/45 dark:bg-[var(--surface)] border border-white/80 dark:border-[#5332C9]/60 shadow-[0_20px_50px_rgba(14,165,233,0.08)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl overflow-hidden">
        
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#5332C9]/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Resolved Rubber Stamp Mark with Scroll Reveal */}
        <div ref={revealRef} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <div>
            <div 
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold mb-4 border scroll-reveal ${isVisible ? 'is-revealed' : ''}`}
              style={{
                backgroundColor: theme === 'dark' ? 'rgba(241, 249, 90, 0.15)' : 'rgba(255, 85, 85, 0.15)',
                color: accentColor,
                borderColor: theme === 'dark' ? 'rgba(241, 249, 90, 0.35)' : 'rgba(255, 85, 85, 0.35)',
              }}
            >
              <span>INCIDENT #001 · STATUS:</span>
              <span className="underline decoration-2">RESOLVED</span>
            </div>
            <h2 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[var(--text-heading)] scroll-reveal scroll-reveal-delay-1 ${isVisible ? 'is-revealed' : ''}`}>
              Ticket Resolved. <br />
              <span 
                className="text-transparent bg-clip-text bg-gradient-to-r"
                style={{
                  backgroundImage: theme === 'dark'
                    ? 'linear-gradient(to right, #5332C9, #8F78F0, #F1F95A)'
                    : 'linear-gradient(to right, #5332C9, #8F78F0, #FF5555)',
                }}
              >
                Let's Start a Conversation.
              </span>
            </h2>
            <div 
              className={`h-1 w-24 rounded-full mt-3 mb-2 reveal-line-sweep ${isVisible ? 'is-revealed' : ''}`}
              style={{ backgroundColor: accentColor }}
            />
          </div>

          {/* Stamped Badge in Sunset Orange (#FF5555 in light mode, #F1F95A in dark mode) */}
          <div 
            className={`border-4 rounded-2xl p-4 text-center transform rotate-2 select-none bg-white/60 dark:bg-[var(--bg)]/80 backdrop-blur-md self-start sm:self-auto scroll-reveal scroll-reveal-delay-2 ${isVisible ? 'is-revealed' : ''}`}
            style={{
              borderColor: accentColor,
              boxShadow: theme === 'dark' ? '0 0 25px rgba(241,249,90,0.25)' : '0 0 25px rgba(255,85,85,0.25)',
            }}
          >
            <div className="text-[11px] font-mono tracking-widest font-bold" style={{ color: accentColor }}>HASAN'S TRIAGE</div>
            <div className="text-3xl font-black font-['Syne',sans-serif] tracking-wider my-0.5" style={{ color: accentColor }}>RESOLVED</div>
            <div className="text-[9px] font-mono text-[var(--muted)]">NO SLA BREACH · 0 LEAKS</div>
          </div>
        </div>

        <p className={`text-sm sm:text-base text-slate-700 dark:text-zinc-200 font-medium max-w-xl mb-10 leading-relaxed font-sans scroll-reveal scroll-reveal-delay-3 ${isVisible ? 'is-revealed' : ''}`}>
          Whether you need an operational audit, ITIL dual-SLA logic design, or systems architecture for your enterprise, my inbox is open.
        </p>

        {/* Direct Email Copy Card */}
        <div className="p-4 sm:p-6 rounded-2xl bg-white/40 dark:bg-[var(--bg)] border border-white/70 dark:border-[var(--border)] backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 max-w-2xl mb-8 shadow-xs">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#5332C9]/15 flex items-center justify-center text-[#5332C9] dark:text-[#B8A6FF] shrink-0">
              <Mail size={16} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-mono text-[var(--muted)] uppercase font-semibold">Direct Inbound Email</div>
              <a 
                href={`mailto:${directEmail}`}
                onClick={() => sound.playClick()}
                className={`text-[11px] xs:text-xs sm:text-sm md:text-base font-mono font-bold text-[var(--text)] transition-colors break-all sm:break-normal truncate sm:overflow-visible block ${
                  theme === 'dark' ? 'hover:text-[#F1F95A]' : 'hover:text-[#FF5555]'
                }`}
                title={directEmail}
              >
                {directEmail}
              </a>
            </div>
          </div>

          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-white/70 dark:bg-[var(--surface)] border border-slate-200 dark:border-[var(--border)] hover:border-[#5332C9] text-xs font-mono font-semibold text-[var(--text)] transition-all cursor-pointer shadow-xs shrink-0 self-start sm:self-auto"
          >
            {copied ? (
              <>
                <Check size={14} style={{ color: accentColor }} />
                <span style={{ color: accentColor }}>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>Copy Address</span>
              </>
            )}
          </button>
        </div>

        {/* Direct Inquiry Form in Crystal Glass */}
        <div className="max-w-2xl p-4 sm:p-8 rounded-2xl bg-white/40 dark:bg-[var(--bg)] border border-white/70 dark:border-[var(--border)] backdrop-blur-md mb-10 shadow-xs">
          <div 
            className="text-xs font-mono uppercase tracking-wider mb-4 flex items-center gap-2 font-bold"
            style={{ color: accentColor }}
          >
            <Send size={13} />
            <span>Fast Dispatch Inquiry Box</span>
          </div>

          <form onSubmit={handleSendInquiry} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono text-slate-600 dark:text-[var(--muted)] mb-1 font-semibold">Your Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/70 dark:bg-[var(--surface)] border border-white/80 dark:border-[var(--border)] text-xs text-slate-900 dark:text-[var(--text)] focus:border-[#5332C9] outline-none transition-colors shadow-xs"
                  />
                  <User size={13} className="absolute right-3 top-3 text-slate-400 dark:text-[var(--muted)]" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-600 dark:text-[var(--muted)] mb-1 font-semibold">Your Email</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    placeholder="jane@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/70 dark:bg-[var(--surface)] border border-white/80 dark:border-[var(--border)] text-xs text-slate-900 dark:text-[var(--text)] focus:border-[#5332C9] outline-none transition-colors shadow-xs"
                  />
                  <Mail size={13} className="absolute right-3 top-3 text-slate-400 dark:text-[var(--muted)]" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-slate-600 dark:text-[var(--muted)] mb-1 font-semibold">Message / Systems Requirement</label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your process bottleneck or operational inquiry..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/70 dark:bg-[var(--surface)] border border-white/80 dark:border-[var(--border)] text-xs text-slate-900 dark:text-[var(--text)] focus:border-[#5332C9] outline-none transition-colors resize-none shadow-xs"
              />
            </div>

            {/* Interactive Experience Rating Slider */}
            <FaceRating
              value={experienceRating}
              onChange={(val, lbl) => {
                setExperienceRating(val);
                setRatingLabel(lbl);
              }}
              theme={theme}
            />

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#5332C9] hover:bg-[#4323b0] disabled:opacity-75 disabled:cursor-not-allowed text-white font-bold text-xs transition-all shadow-md cursor-pointer shrink-0"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={14} className="animate-spin text-[#F1F95A]" />
                    <span>Dispatching Inquiry...</span>
                  </>
                ) : sent ? (
                  <>
                    <Check size={14} className="text-[#F1F95A] dark:text-[#F1F95A]" />
                    <span>Inquiry Dispatched!</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Inquiry to Hasan</span>
                  </>
                )}
              </button>

              {sent && (
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  <Check size={14} />
                  <span>Delivered to Hasan's inbox · We'll get back to you shortly!</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="text-xs font-mono text-[#FF5555]">
                  Opening your email client as fallback...
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Social and CV Links */}
        <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-slate-200/60 dark:border-[var(--border)]">
          <a
            href="/assets/Hasan_CV.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={() => sound.playClick()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all shadow-md cursor-pointer"
            style={{
              backgroundColor: theme === 'dark' ? '#F1F95A' : '#FF5555',
              color: theme === 'dark' ? '#121214' : '#FFFFFF',
            }}
          >
            <FileText size={15} />
            <span>Download CV (PDF)</span>
          </a>

          {contactLinks.slice(1).map((item, i) => (
            <a
              key={i}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/60 dark:bg-[var(--bg)] border border-white/80 dark:border-[var(--border)] hover:border-[#5332C9] text-xs font-mono text-[var(--text)] transition-all cursor-pointer shadow-xs"
            >
              <span>{item.label}</span>
              <ArrowUpRight size={13} className="text-[var(--muted)]" />
            </a>
          ))}
        </div>

      </div>

      {/* Footer copyright and Music Attribution */}
      <footer className="mt-16 pt-8 border-t border-slate-200/60 dark:border-white/5 flex flex-col items-center justify-center gap-3 text-center text-xs font-mono text-[var(--muted)]">
        <p>
          © {new Date().getFullYear()} {siteContent.config.owner} · Hasan's Triage Room · All systems operational.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] text-slate-500 dark:text-zinc-500">
          <span>Music track: <strong className="text-slate-700 dark:text-zinc-300">Legend by Pufino</strong></span>
          <span>·</span>
          <span>
            Source:{' '}
            <a 
              href="https://freetouse.com/music" 
              target="_blank" 
              rel="noreferrer" 
              className={`underline transition-colors ${
                theme === 'dark' ? 'hover:text-[#F1F95A]' : 'hover:text-[#FF5555]'
              }`}
            >
              https://freetouse.com/music
            </a>
          </span>
          <span>·</span>
          <span>No Copyright Music for Videos (Free)</span>
        </div>
      </footer>
    </section>
  );
};
