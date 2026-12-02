import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE_DATA } from '../data/portfolio';

export function AboutEducation() {
  return (
    <section id="about" className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs font-medium text-[#2563EB]">
              01. About Me
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl text-balance">
              Focused on clean code, web engineering, and AI foundations.
            </h2>
            <p className="mt-5 max-w-[64ch] text-base leading-[1.75] text-[#475569]">
              {PROFILE_DATA.aboutSummary}
            </p>
            <p className="mt-4 max-w-[64ch] text-base leading-[1.75] text-[#475569]">
              Alongside coursework in Artificial Intelligence and Machine Learning, I actively build
              academic web applications and database-driven tools to strengthen my practical software
              development workflow with Git and GitHub.
            </p>
          </motion.div>

          <motion.div
            id="education"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#FAFAFB] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                <div>
                  <p className="font-mono text-xs font-medium text-[#2563EB]">
                    02. Education
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0F172A]">
                    {PROFILE_DATA.education.institution}
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2563EB]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <dl className="mt-5 divide-y divide-[#E2E8F0]">
                <div className="py-3.5 first:pt-0">
                  <dt className="text-xs font-medium text-[#64748B]">Degree &amp; Specialization</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
                    {PROFILE_DATA.education.degree}
                  </dd>
                </div>

                <div className="grid grid-cols-2 gap-4 py-3.5 last:pb-0">
                  <div>
                    <dt className="text-xs font-medium text-[#64748B]">Current Year</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
                      {PROFILE_DATA.education.year}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#64748B]">CGPA</dt>
                    <dd className="mt-1 font-mono text-base font-semibold tabular-nums text-[#2563EB]">
                      {PROFILE_DATA.education.cgpa}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
