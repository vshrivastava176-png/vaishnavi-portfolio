import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PROJECTS, ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

type FilterOption = 'All' | 'Web Development' | 'Database & Systems';

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Web Development',
  'Database & Systems',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium text-[#2563EB]">
              04. Projects
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl text-balance">
              Selected academic and software projects.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#F4F5F7] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FAFAFB] transition-colors duration-150 hover:border-[#CBD5E1] hover:bg-white"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Inspect details for ${project.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F4F5F7] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                {!failedImages[project.id] ? (
                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(project.id)}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F4F5F7] to-[#E2E8F0] p-6">
                    <FolderGit2 className="h-7 w-7 text-[#2563EB]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-xs text-[#64748B]">{project.index}</p>
                      <p className="mt-1 font-display text-lg font-bold text-[#0F172A]">
                        {project.title}
                      </p>
                    </div>
                  </div>
                )}
              </button>

              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-xs text-[#64748B] tabular-nums">
                  {project.index} <span aria-hidden="true">·</span> {project.category}
                </p>

                <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#0F172A]">
                  {project.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-[1.65] text-[#475569]">
                  {project.shortDescription}
                </p>

                <p className="mt-5 border-t border-[#E2E8F0] pt-4 font-mono text-xs text-[#0F172A]">
                  {project.technologies.join(' · ')}
                </p>

                <div className="mt-5 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2563EB] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    View Details
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#2563EB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    title="Placeholder link pointing to Vaishnavi's GitHub profile"
                  >
                    GitHub Link
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
