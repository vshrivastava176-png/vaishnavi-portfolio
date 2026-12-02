import { Award, Check, Download, Eye, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { CREDENTIALS } from '../data/portfolio';
import { downloadResumePdf } from '../utils/resumePdf';

interface CredentialsResumeSectionProps {
  onOpenResumePreview: () => void;
}

export function CredentialsResumeSection({
  onOpenResumePreview,
}: CredentialsResumeSectionProps) {
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'downloaded'>('idle');

  const handleDownload = async () => {
    await downloadResumePdf();
    setDownloadStatus('downloaded');
    setTimeout(() => setDownloadStatus('idle'), 3000);
  };

  return (
    <section id="credentials" className="border-b border-[#E2E8F0] bg-[#FAFAFB]">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="border-b border-[#E2E8F0] pb-6">
          <p className="font-mono text-xs font-medium text-[#2563EB]">
            05. Certifications &amp; Achievements
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl text-balance">
            Verified milestones and practical experience.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CREDENTIALS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FAFAFB] text-[#2563EB]">
                {item.type === 'Certification' ? (
                  <Award className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Trophy className="h-5 w-5" aria-hidden="true" />
                )}
              </div>

              <div>
                <p className="font-mono text-xs text-[#64748B]">
                  {item.type} <span aria-hidden="true">·</span> {item.context}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          id="resume"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col justify-between gap-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium text-[#2563EB]">
              06. Resume
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
              Download Vaishnavi Shrivastava&apos;s Resume
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Access a clean PDF summary of my academic background, technical skills, and software
              projects—ready to swap in my final resume PDF file at{' '}
              <code className="font-mono text-xs text-[#0F172A]">
                /Vaishnavi_Shrivastava_Resume.pdf
              </code>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              {downloadStatus === 'downloaded' ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Resume Downloaded
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenResumePreview}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FAFAFB] px-5 py-2.5 text-sm font-semibold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0F172A] hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              Preview Resume
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
