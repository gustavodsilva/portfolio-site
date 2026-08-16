import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading'
import { projects } from '../../data/projects'

export default function FeaturedProject() {
  const project = projects.find((p) => p.featured)
  const [active, setActive] = useState(0)

  if (!project) return null

  return (
    <section id="projetos" className="border-t border-line bg-cloud py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Projeto em destaque" title={project.title} subtitle={project.segment} />

        <div className="mt-10 grid gap-8 rounded-card border border-line bg-paper p-6 shadow-card sm:p-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-graphite leading-relaxed">{project.summary}</p>

            <ul className="mt-6 space-y-3">
              {project.facts.map((fact) => (
                <li key={fact} className="flex items-start gap-3 text-sm text-graphite">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {fact}
                </li>
              ))}
            </ul>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-2 font-mono text-xs font-medium text-accent-deep">
              {project.devTime}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-lg border border-line bg-cloud p-4">
                <p className="eyebrow mb-1.5 text-mist">Antes</p>
                <p className="text-sm text-graphite">{project.before}</p>
              </div>
              <div className="rounded-lg border border-accent/25 bg-accent-soft p-4">
                <p className="eyebrow mb-1.5">Depois</p>
                <p className="text-sm text-graphite">{project.after}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {/* moldura estilo navegador */}
            <div className="overflow-hidden rounded-card border border-line shadow-panel">
              <div className="flex items-center gap-2 border-b border-line bg-cloud px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="ml-3 font-mono text-[11px] text-mist">
                  {project.screenshots[active].label}
                </span>
              </div>
              <img
                src={project.screenshots[active].src}
                alt={`${project.title} — ${project.screenshots[active].label}`}
                className="w-full bg-paper"
              />
            </div>

            {/* miniaturas */}
            {project.screenshots.length > 1 && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {project.screenshots.map((shot, index) => (
                  <button
                    key={shot.label}
                    type="button"
                    onClick={() => setActive(index)}
                    className={`overflow-hidden rounded-lg border-2 transition-colors ${
                      index === active ? 'border-accent' : 'border-line hover:border-mist'
                    }`}
                    aria-label={`Ver: ${shot.label}`}
                    aria-pressed={index === active}
                  >
                    <img src={shot.src} alt="" aria-hidden="true" className="h-16 w-full object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

