import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, X, Cpu, CheckCircle } from 'lucide-react';
import type { ProjectItem, SiteContent } from '../data/content';

interface PortfolioSectionProps {
  t: SiteContent['portfolio'];
}

export function PortfolioSection({ t }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'carbon' | 'flood' | 'lulc' | 'fire'>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeFilter === 'all'
      ? t.projects
      : t.projects.filter((project) => project.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="portfolio" className="border-b border-hairline bg-[#1a5354] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#9EFF34]">
              {t.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl text-[#F4E0D9] sm:text-4xl lg:text-5xl">{t.title}</h2>
            <p className="mt-4 text-base text-[#F4E0D9]/85">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2 lg:shrink-0" role="tablist" aria-label="Filter projects">
            {t.filters.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'border-[#9EFF34] bg-[#9EFF34] text-[#062122]'
                      : 'border-hairline bg-[#062122]/40 text-[#F4E0D9] hover:border-[#9EFF34] hover:text-[#9EFF34]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-hairline bg-[#062122]/75 transition-all duration-300 hover:-translate-y-1 hover:border-[#9EFF34]"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-hairline">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062122]/85 via-transparent to-transparent" />
                <div className="absolute top-3.5 left-3.5 rounded-full border border-[#9EFF34]/45 bg-[#062122]/85 px-3 py-1 text-xs font-semibold text-[#9EFF34] backdrop-blur-sm">
                  {project.categoryLabel}
                </div>
                <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 text-xs text-[#F4E0D9]/90">
                  <MapPin className="h-3.5 w-3.5 text-[#9EFF34]" />
                  {project.region}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-2xl text-[#F4E0D9] transition-colors group-hover:text-[#9EFF34]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#F4E0D9]/80">{project.subtitle}</p>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2 border-y border-hairline py-3.5">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-[10px] tracking-wider text-[#F4E0D9]/55">{m.label}</div>
                      <div className="mt-0.5 text-sm font-semibold text-[#B6FF67]">{m.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.sensors.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="rounded border border-hairline bg-[#1a5354]/40 px-2 py-0.5 text-[11px] text-[#F4E0D9]/85"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9EFF34]">
                    {t.viewDetails}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041617]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-hairline-strong bg-[#062122] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-hairline">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062122] via-[#062122]/25 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline bg-[#062122]/85 text-[#F4E0D9] hover:border-[#9EFF34] hover:text-[#9EFF34]"
                aria-label={t.closeLabel}
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="rounded-full bg-[#9EFF34] px-3 py-1 text-xs font-semibold text-[#062122]">
                  {selectedProject.categoryLabel}
                </span>
                <h3 id="project-modal-title" className="mt-2.5 text-2xl text-[#F4E0D9] sm:text-3xl">
                  {selectedProject.title}
                </h3>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <p className="text-base leading-relaxed text-[#F4E0D9]/90">{selectedProject.summary}</p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-hairline bg-[#1a5354]/25 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#9EFF34]">
                    <Cpu className="h-4 w-4" />
                    {t.methodologyLabel}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4E0D9]/85">
                    {selectedProject.methodology}
                  </p>
                </div>
                <div className="rounded-xl border border-hairline bg-[#1a5354]/25 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#9EFF34]">
                    <CheckCircle className="h-4 w-4" />
                    {t.impactLabel}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4E0D9]/85">
                    {selectedProject.impact}
                  </p>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold tracking-widest text-[#F4E0D9]/65">
                  {t.sensorsLabel}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.sensors.map((sensor) => (
                    <span
                      key={sensor}
                      className="rounded-full border border-[#9EFF34]/40 bg-[#1a5354]/40 px-3 py-1 text-xs font-medium text-[#B6FF67]"
                    >
                      {sensor}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="cursor-pointer rounded-full bg-[#9EFF34] px-6 py-2.5 text-sm font-semibold text-[#062122] transition-colors hover:bg-[#F4E0D9]"
                >
                  {t.closeLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
