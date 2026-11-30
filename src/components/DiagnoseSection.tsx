import React from 'react';
import { Search, GitCommit, CheckCircle2, ArrowRight } from 'lucide-react';
import { sound } from '../utils/audio';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface DiagnoseSectionProps {
  theme?: 'dark' | 'light';
}

export const DiagnoseSection: React.FC<DiagnoseSectionProps> = ({ theme = 'dark' }) => {
  const [activeStep, setActiveStep] = React.useState<string | null>(null);
  const { ref: revealRef, isVisible } = useScrollReveal();

  const steps = [
    {
      num: '01',
      title: 'Find the Friction',
      tag: 'DISCOVERY',
      desc: 'Audit operational bottlenecks where teams lose hours to manual verification, spreadsheets, or delayed escalations.',
      icon: Search,
      tagColorClass: 'text-[#E03535]',
      iconBoxClass: 'bg-[#FF5555]/15 border-[#FF5555]/40 text-[#FF5555]',
    },
    {
      num: '02',
      title: 'Map the System',
      tag: 'ARCHITECTURE',
      desc: 'Model end-to-end workflows using BPMN 2.0, ITIL taxonomies, and dual-SLA logic with clear response/resolution windows.',
      icon: GitCommit,
      tagColorClass: theme === 'dark' ? 'text-[#A78BFA]' : 'text-[#5332C9]',
      iconBoxClass: theme === 'dark' ? 'bg-[#5332C9]/20 border-[#5332C9]/40 text-[#A78BFA]' : 'bg-[#5332C9]/15 border-[#5332C9]/40 text-[#5332C9]',
    },
    {
      num: '03',
      title: 'Fix the Leak',
      tag: 'RESOLUTION',
      desc: 'Deploy resilient systems, automated triage pipelines, and AI-assisted classification to stop time and revenue leaks.',
      icon: CheckCircle2,
      tagColorClass: theme === 'dark' ? 'text-[#F1F95A]' : 'text-[#FF5555]',
      iconBoxClass: theme === 'dark' 
        ? 'bg-[#F1F95A]/15 border-[#F1F95A]/40 text-[#F1F95A]' 
        : 'bg-[#FF5555]/15 border-[#FF5555]/40 text-[#FF5555]',
    },
  ];

  return (
    <section id="diagnose" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/60 dark:border-[var(--border)] z-10 relative">
      <div ref={revealRef} className="mb-16">
        <div className={`flex items-center gap-2 mb-3 font-mono text-xs text-[#E03535] dark:text-[#FF5555] font-bold scroll-reveal ${isVisible ? 'is-revealed' : ''}`}>
          <span className="w-2 h-2 rounded-full bg-[#E03535] dark:bg-[#FF5555]" />
          <span>HOW I THINK · DIAGNOSTIC LIFECYCLE</span>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className={`text-3xl sm:text-5xl font-extrabold text-[var(--text-heading)] mb-2 scroll-reveal scroll-reveal-delay-1 ${isVisible ? 'is-revealed' : ''}`}>
              Diagnose the Leak. Build the System.
            </h2>
            <div 
              className={`h-1 w-20 rounded-full mb-3 reveal-line-sweep ${isVisible ? 'is-revealed' : ''}`}
              style={{ backgroundColor: theme === 'dark' ? '#F1F95A' : '#FF5555' }}
            />
            <p className={`text-slate-700 dark:text-zinc-200 font-medium text-sm sm:text-base max-w-xl scroll-reveal scroll-reveal-delay-2 ${isVisible ? 'is-revealed' : ''}`}>
              A three-stage methodology designed to transform messy operations into automated, measurable workflows.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isCurrentActive = activeStep === step.num;
          return (
            <div
              key={step.num}
              onClick={() => {
                sound.playClick();
                setActiveStep(prev => prev === step.num ? null : step.num);
              }}
              className="spotlight-card rounded-3xl p-8 border border-[var(--border)] bg-[var(--surface)] flex flex-col justify-between cursor-pointer group shadow-sm transition-all"
              style={{
                borderColor: isCurrentActive ? (theme === 'dark' ? '#F1F95A' : '#FF5555') : undefined,
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className={`text-3xl font-mono font-extrabold transition-colors ${
                    isCurrentActive
                      ? (theme === 'dark' ? 'text-[#F1F95A]' : 'text-[#FF5555]')
                      : (theme === 'dark' ? 'text-zinc-500 group-hover:text-[#F1F95A]' : 'text-slate-400 group-hover:text-[#FF5555]')
                  }`}>
                    {step.num}
                  </span>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all ${step.iconBoxClass}`}>
                    <Icon size={22} />
                  </div>
                </div>

                <div className={`text-[10px] font-mono font-bold tracking-wider mb-2 ${step.tagColorClass}`}>
                  {step.tag}
                </div>
                <h3 
                  className={`text-2xl font-bold mb-3 transition-colors ${
                    isCurrentActive
                      ? (theme === 'dark' ? 'text-[#F1F95A]' : 'text-[#FF5555]')
                      : (theme === 'dark' ? 'text-white group-hover:text-[#F1F95A]' : 'text-slate-900 group-hover:text-[#FF5555]')
                  }`}
                  style={{
                    color: isCurrentActive ? (theme === 'dark' ? '#F1F95A' : '#FF5555') : undefined,
                  }}
                >
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed font-sans">
                  {step.desc}
                </p>
              </div>

              {idx < 2 && (
                <div className={`hidden lg:flex items-center gap-1 text-[11px] font-mono text-[var(--muted)] pt-6 transition-colors ${
                  theme === 'dark' ? 'group-hover:text-[#F1F95A]' : 'group-hover:text-[#FF5555]'
                }`}>
                  <span>Next Step</span>
                  <ArrowRight size={14} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
