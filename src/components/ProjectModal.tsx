import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white/95 px-6 py-4 backdrop-blur-xs">
          <p className="font-mono text-xs text-[#64748B] tabular-nums">
            {project.index} <span aria-hidden="true">·</span> {project.category}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0F172A] transition-colors hover:bg-[#F4F5F7] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F4F5F7]">
            {!imageError ? (
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="aspect-[16/10] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[16/10] w-full items-end bg-gradient-to-br from-[#F4F5F7] to-[#E2E8F0] p-6">
                <p className="font-display text-lg font-bold text-[#0F172A]">
                  {project.title}
                </p>
              </div>
            )}
          </div>

          <h3
            id="project-modal-title"
            className="mt-6 font-display text-2xl font-bold tracking-tight text-[#0F172A]"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-base leading-[1.7] text-[#475569]">
            {project.fullDescription}
          </p>

          <div className="mt-6 border-t border-[#E2E8F0] pt-5">
            <h4 className="text-xs font-semibold text-[#64748B]">
              Key Highlights
            </h4>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#0F172A]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium text-[#64748B]">Technologies Used</p>
              <p className="mt-1 font-mono text-sm font-medium text-[#0F172A]">
                {project.technologies.join(' · ')}
              </p>
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              {project.githubLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
