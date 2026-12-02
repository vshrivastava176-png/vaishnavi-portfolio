import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { HERO_IMAGE, PROFILE_DATA } from '../data/portfolio';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="border-b border-[#E2E8F0] bg-[#FAFAFB]">
      <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-14 sm:px-8 sm:pt-16 sm:pb-18 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-sm font-medium text-[#2563EB]">
              {PROFILE_DATA.tagline}
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.35rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#0F172A] text-balance">
              {PROFILE_DATA.name}
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-[1.7] text-[#475569] sm:text-[17px]">
              {PROFILE_DATA.welcomeMessage}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-6 py-2.5 text-sm font-semibold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0F172A] hover:bg-[#F4F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F4F5F7] sm:min-h-[340px]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE.url}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-start justify-end bg-gradient-to-br from-[#F4F5F7] via-[#FFFFFF] to-[#E2E8F0] p-8">
                  <p className="font-mono text-xs text-[#64748B]">
                    BTech CSE (AI &amp; ML)
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#0F172A]">
                    {PROFILE_DATA.name}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-2 border-t border-[#E2E8F0] pt-8 sm:grid-cols-4 sm:gap-6">
          <div className="py-2 pr-4">
            <p className="text-xs font-medium text-[#64748B]">University</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A] sm:text-base">
              {PROFILE_DATA.education.institution}
            </p>
          </div>

          <div className="py-2 sm:border-l sm:border-[#E2E8F0] sm:pl-6">
            <p className="text-xs font-medium text-[#64748B]">Program</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A] sm:text-base">
              BTech CSE (AI/ML)
            </p>
          </div>

          <div className="py-2 pr-4 sm:border-l sm:border-[#E2E8F0] sm:pl-6">
            <p className="text-xs font-medium text-[#64748B]">Academic Year</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A] sm:text-base">
              {PROFILE_DATA.education.year}
            </p>
          </div>

          <div className="py-2 sm:border-l sm:border-[#E2E8F0] sm:pl-6">
            <p className="text-xs font-medium text-[#64748B]">Current CGPA</p>
            <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#2563EB] sm:text-base">
              {PROFILE_DATA.education.cgpa} / 10.0
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
