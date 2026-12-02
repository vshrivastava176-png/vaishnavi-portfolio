import { Check, Download, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CREDENTIALS, PROFILE_DATA, PROJECTS, SKILL_GROUPS } from '../data/portfolio';
import { downloadResumePdf } from '../utils/resumePdf';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownload = async () => {
    await downloadResumePdf();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white/95 px-6 py-4 backdrop-blur-xs">
          <p className="font-mono text-xs text-[#64748B]">
            Resume Preview <span aria-hidden="true">·</span> PDF Ready
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              {downloaded ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Downloaded
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download Resume
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0F172A] transition-colors hover:bg-[#F4F5F7] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <div className="border-b border-[#E2E8F0] pb-6">
            <h2
              id="resume-modal-title"
              className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl"
            >
              {PROFILE_DATA.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#2563EB]">
              {PROFILE_DATA.tagline}
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
              <span>Email: {PROFILE_DATA.contact.emailPlaceholder} (Placeholder)</span>
              <span aria-hidden="true">·</span>
              <span>GitHub: github.com/{PROFILE_DATA.contact.githubHandle}</span>
              <span aria-hidden="true">·</span>
              <span>LinkedIn: linkedin.com/in/{PROFILE_DATA.contact.linkedinLabel}</span>
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <h3 className="font-mono text-xs font-semibold text-[#64748B]">
                Education
              </h3>
              <div className="mt-2.5 text-sm">
                <p className="font-semibold text-[#0F172A]">
                  {PROFILE_DATA.education.institution}
                </p>
                <p className="mt-0.5 text-[#475569]">{PROFILE_DATA.education.degree}</p>
                <p className="mt-1 font-mono text-xs tabular-nums text-[#2563EB]">
                  {PROFILE_DATA.education.year} · CGPA {PROFILE_DATA.education.cgpa}
                </p>
              </div>

              <h3 className="mt-6 font-mono text-xs font-semibold text-[#64748B]">
                Technical Skills
              </h3>
              <div className="mt-2.5 space-y-2.5 text-sm">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.id}>
                    <p className="font-semibold text-[#0F172A]">{group.category}</p>
                    <p className="text-xs text-[#475569]">
                      {group.skills.map((s) => s.name).join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="sm:col-span-8 sm:border-l sm:border-[#E2E8F0] sm:pl-6">
              <h3 className="font-mono text-xs font-semibold text-[#64748B]">
                About
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {PROFILE_DATA.aboutSummary}
              </p>

              <h3 className="mt-6 font-mono text-xs font-semibold text-[#64748B]">
                Projects
              </h3>
              <div className="mt-3 space-y-4">
                {PROJECTS.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[#0F172A]">
                        {project.title}
                      </p>
                      <p className="font-mono text-xs text-[#64748B]">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {project.shortDescription}
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="mt-6 font-mono text-xs font-semibold text-[#64748B]">
                Certifications &amp; Achievements
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#475569]">
                {CREDENTIALS.map((cred) => (
                  <li key={cred.id}>
                    <span className="font-semibold text-[#0F172A]">
                      {cred.title} ({cred.type}):
                    </span>{' '}
                    {cred.description}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
