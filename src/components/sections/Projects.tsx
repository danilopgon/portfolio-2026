'use client'
import Capture from '@/components/work/Capture'
import SectionHeader from '@/components/ui/SectionHeader'

import type { ProjectCard } from '@/lib/projects'
import { useLanguage } from '@/lib/i18n/context'

export default function Projects({ projects }: { projects: ProjectCard[] }) {
  const { locale, t } = useLanguage()
  const es = locale === 'es'
  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-b border-border">
      <SectionHeader id="projects-heading" title={t.projects.title} number="03" />
      <div className="grid md:grid-cols-2">
        {projects.map(
          ({ slug, name, featured, summary, status, image, width, height, stack }, i) => {
            const lead = featured && i === 0
            return (
              <a
                key={slug}
                href={`${es ? '' : '/en'}/work/${slug}`}
                className={`project-card group active:bg-faint border-b border-border focus-visible:outline-offset-[-4px] ${lead ? 'md:col-span-2 grid md:grid-cols-[2fr_3fr] items-center' : featured ? 'md:odd:border-l flex flex-col' : 'md:col-span-2'}`}
              >
                <div
                  className={`grid gap-3 px-6 md:px-[4vw] items-center ${featured ? 'py-8' : 'py-5 md:grid-cols-[2fr_3fr_auto]'}`}
                >
                  <div>
                    <span className="text-[var(--dim)] text-base">
                      <span className="text-coral mr-3">{String(i + 1).padStart(2, '0')}</span>
                      {status[locale]}
                    </span>
                    <h3
                      className={`font-bebas leading-none mt-2 group-hover:text-coral group-focus-visible:text-coral ${lead ? 'text-[clamp(72px,9vw,150px)]' : featured ? 'text-[clamp(48px,5vw,86px)]' : 'text-[clamp(32px,3vw,54px)]'}`}
                    >
                      {name}
                    </h3>
                  </div>
                  <p
                    className={
                      featured
                        ? 'text-[clamp(20px,1.8vw,32px)] leading-tight max-w-[42ch]'
                        : 'text-cream'
                    }
                  >
                    {summary[locale]}
                  </p>
                  {featured && <p className="text-[var(--dim)]">{stack.join(' · ')}</p>}
                  <span className="text-coral">
                    {es ? 'Leer caso' : 'Read case study'} <span aria-hidden>→</span>
                  </span>
                </div>
                {featured && (
                  <div className={lead ? 'mx-6 md:mr-[4vw] my-6' : 'mt-auto'}>
                    <Capture image={image} width={width} height={height} />
                  </div>
                )}
              </a>
            )
          }
        )}
      </div>
    </section>
  )
}
