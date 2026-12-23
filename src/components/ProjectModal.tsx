import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0B121C] text-slate-100 shadow-2xl font-studio-body"
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-800 bg-[#0B121C]/95 px-6 py-4 backdrop-blur-sm">
          <p className="text-xs font-medium text-slate-400">
            <span className="font-mono-data text-emerald-400">{project.index}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{project.domain}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{project.platform}</span>
          </p>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Media Visual */}
        <div className="aspect-[16/9] max-h-[280px] w-full overflow-hidden">
          <SafeImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackTitle={project.shortTitle}
            dark
            className="h-full w-full object-cover"
          />
        </div>

        {/* Content Body */}
        <div className="space-y-6 p-6 sm:p-7">
          <div className="space-y-3">
            <h2
              id="project-modal-title"
              className="font-studio-display text-2xl sm:text-3xl font-semibold tracking-tight text-balance"
            >
              {project.title}
            </h2>
            <p className="text-sm font-medium text-emerald-400">
              {project.headline}
            </p>
            <p className="max-w-[68ch] text-[15px] leading-relaxed text-slate-300">
              {project.summary}
            </p>
            <p className="max-w-[68ch] text-[15px] leading-relaxed text-slate-400">
              {project.validationSummary}
            </p>
          </div>

          <div className="grid gap-6 border-y border-slate-800 py-5 sm:grid-cols-2">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-slate-400">
                Testing Types
              </h3>
              <p className="text-sm leading-relaxed text-slate-200">
                {project.testingTypes.join(' · ')}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-slate-400">
                Tools & Stack
              </h3>
              <p className="text-sm leading-relaxed text-slate-200">
                {project.tools.join(' · ')}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-studio-display text-lg font-semibold">
              Key QA Responsibilities & Deliverables
            </h3>
            <ul className="space-y-3">
              {project.responsibilities.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-4 text-[15px] leading-relaxed text-slate-300"
                >
                  <span className="font-mono-data mt-0.5 text-xs shrink-0 text-slate-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
