import type { Metadata } from 'next'
import Capture from './Capture'
import { notFound } from 'next/navigation'
import { inlineParts, plainText, publishedProjects } from '@/lib/projects'
import type { Locale } from '@/lib/i18n/translations'
import ProcessFigure from './ProcessFigure'
import styles from './Case.module.css'

export type CaseProps = { params: Promise<{ slug: string }> }
export const caseParams = () => publishedProjects().map(({ slug }) => ({ slug }))
async function lookup(params: CaseProps['params']) {
  const { slug } = await params
  return publishedProjects().find((p) => p.slug === slug) ?? notFound()
}
function paths(slug: string) {
  return { es: '/work/' + slug, en: '/en/work/' + slug }
}

export async function caseMetadata(params: CaseProps['params'], locale: Locale): Promise<Metadata> {
  const p = await lookup(params)
  const languages = paths(p.slug)
  const title = p.name + ' · ' + p.title[locale]
  const description = p.description?.[locale] ?? plainText(p.summary[locale])
  return {
    metadataBase: new URL('https://www.danilopgon.com'),
    title,
    description,
    alternates: { canonical: languages[locale], languages },
    openGraph: {
      title,
      description,
      url: languages[locale],
      type: 'article',
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      images: [{ url: p.image, width: p.width, height: p.height, alt: p.caption[locale] }],
    },
  }
}

export async function casePage(params: CaseProps['params'], locale: Locale) {
  const p = await lookup(params)
  const es = locale === 'es'
  const other = es ? 'en' : 'es'
  const back = (
    <a href={'/?lang=' + locale + '#projects'}>← {es ? 'Trabajo seleccionado' : 'Selected work'}</a>
  )
  function renderText(value: string) {
    return inlineParts(value).map(({ label, target }, index) => {
      if (!target) return label
      const [type, key] = target.split(':')
      const href = type === 'case' ? paths(key)[locale] : p.sources[Number(key) - 1].url
      return (
        <a key={index} href={href} className="underline decoration-coral hover:text-coral">
          {label}
        </a>
      )
    })
  }
  const ids = p.chapterIds
  const chapters = p.chapters[locale].map(({ heading, paragraphs }, i) => (
    <section key={ids[i]} id={ids[i]} tabIndex={-1} className={styles.chapter}>
      <div className="max-w-[62ch] mx-auto">
        <h2 className="font-bebas text-[clamp(38px,4vw,70px)] leading-none text-balance mb-6">
          {heading}
        </h2>
        {paragraphs.map((text) => (
          <p key={text} className="mb-5 text-[clamp(19px,1.5vw,23px)]">
            {renderText(text)}
          </p>
        ))}
      </div>
      <ProcessFigure id={p.slug + '/' + ids[i]} locale={locale} />
    </section>
  ))
  return (
    <main className="max-w-[1560px] mx-auto px-6 md:px-[6vw] pb-20 [&_a:hover]:underline [&_a:focus-visible]:outline-offset-4 [&_a:active]:underline underline-offset-4">
      <nav className="flex items-center justify-between py-3.5 md:py-6 border-b border-border">
        {back}
        <a
          className="focus-visible:underline active:text-coral"
          lang={other}
          hrefLang={other}
          href={paths(p.slug)[other]}
        >
          {es ? 'English' : 'Español'}
        </a>
      </nav>
      <article className={styles.article}>
        <header className="py-12 md:py-20">
          <div className="w-24 h-1 bg-coral mb-5" />
          <div className="text-coral text-2xl mb-5">
            {p.name} · {String(p.order).padStart(2, '0')}
          </div>
          <h1 className="font-bebas leading-[.94] text-[clamp(48px,7vw,118px)] max-w-[23ch] text-balance">
            {p.title[locale]}
          </h1>
          <p className="text-[clamp(22px,2.2vw,34px)] leading-tight mt-6 max-w-[48ch]">
            {renderText(p.summary[locale])}
          </p>
          {p.wip && (
            <a
              href={p.repo}
              className="mt-8 flex flex-wrap items-center justify-between gap-4 border-l-4 border-coral bg-coral/10 p-5"
            >
              <span className="max-w-[60ch]">{p.status[locale]}</span>
              <span className="text-coral underline">
                {es ? 'Seguir el desarrollo en GitHub' : 'Follow development on GitHub'} ↗
              </span>
            </a>
          )}
          <dl className="grid gap-5 md:grid-cols-3 border-t border-border pt-6 mt-10">
            {[
              [es ? 'Mi papel' : 'My role', p.role[locale]],
              p.wip
                ? [es ? 'Última revisión' : 'Last reviewed', p.verified]
                : [es ? 'Estado' : 'Status', p.status[locale] + ' · ' + p.verified],
              [es ? 'Tecnología' : 'Stack', p.stack.join(' · ')],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[var(--dim)]">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </header>
        <figure className="mb-12">
          <Capture image={p.image} width={p.width} height={p.height} detail />
          <figcaption className="text-[var(--dim)] mt-3">{p.caption[locale]}</figcaption>
        </figure>
        {chapters.length >= 4 && (
          <details className={styles.index}>
            <summary>
              {es ? 'En este caso' : 'In this case'} · {chapters.length}{' '}
              {es ? 'capítulos' : 'chapters'}
            </summary>
            <ol>
              {p.chapters[locale].map(({ heading }, i) => (
                <li key={ids[i]}>
                  <a href={'#' + ids[i]}>{heading}</a>
                </li>
              ))}
            </ol>
          </details>
        )}
        {chapters}
        <footer className="border-t border-border pt-10">
          <h2 className="font-bebas text-5xl">{es ? 'Fuentes y enlaces' : 'Sources and links'}</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 my-8">
            {p.demo && (
              <li>
                <a href={p.demo} className="text-coral">
                  {es ? 'Visitar proyecto' : 'Visit project'} ↗
                </a>
              </li>
            )}
            <li>
              <a href={p.repo} className="text-coral">
                {es ? 'Código' : 'Source code'} ↗
              </a>
            </li>
            {p.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url}>{s[locale]} ↗</a>
              </li>
            ))}
          </ul>
          {back}
        </footer>
      </article>
    </main>
  )
}
