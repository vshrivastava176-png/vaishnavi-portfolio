import { motion } from 'motion/react';
import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#E2E8F0] bg-[#FAFAFB]">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-medium text-[#2563EB]">
              03. Technical Skills
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl text-balance">
              Core languages, web stack, and engineering tools.
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#475569]">
            Foundational technologies applied across academic coursework, relational databases, and web projects.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7"
            >
              <div className="border-b border-[#E2E8F0] pb-4">
                <p className="font-mono text-xs text-[#64748B] tabular-nums">
                  {group.index}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">
                  {group.category}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {group.description}
                </p>
              </div>

              <ul className="mt-4 divide-y divide-[#E2E8F0]">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-baseline justify-between gap-4 py-3 first:pt-1 last:pb-0"
                  >
                    <span className="text-sm font-semibold text-[#0F172A]">
                      {skill.name}
                    </span>
                    <span className="text-right text-xs text-[#64748B]">
                      {skill.role}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
