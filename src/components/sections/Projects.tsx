'use client'
import Capture from '@/components/work/Capture'
import SectionHeader from '@/components/ui/SectionHeader'
import type { ProjectCard } from '@/lib/projects'
import { useLanguage } from '@/lib/i18n/context'
import styles from './Projects.module.css'

export default function Projects({ projects }: { projects: ProjectCard[] }) {
  const { locale, t } = useLanguage()
  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-b border-border">
      <SectionHeader id="projects-heading" title={t.projects.title} number="03" />
      <div className={styles.grid}>
        {projects.map(({ slug, name, featured, wip, teaser, image, width, height }) => (
          <a
            key={slug}
            href={`${locale === 'es' ? '' : '/en'}/work/${slug}`}
            className={`project-card ${styles.card}`}
            data-featured={featured}
          >
            <div className={styles.copy}>
              {wip && (
                <span className={styles.wip}>
                  {locale === 'es' ? 'En desarrollo' : 'Work in progress'}
                </span>
              )}
              <h3>
                {name}
                <span aria-hidden="true">↗</span>
              </h3>
              <p>{teaser[locale]}</p>
            </div>
            <Capture image={image} width={width} height={height} />
          </a>
        ))}
      </div>
    </section>
  )
}
