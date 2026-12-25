import Link from 'next/link'
import FeaturedProject from '@/components/FeaturedProject'
import { getFeaturedProjects, getAllWriting, getHeroProject } from '@/lib/mdx'
import {
  FEATURED_PROJECT_LIMIT,
  RECENT_WRITING_LIMIT,
} from '@/lib/constants'
import { getDrawing } from '@/lib/project-drawings'

export default function Home() {
  const featuredProjects = getFeaturedProjects(FEATURED_PROJECT_LIMIT)
  const recentWriting = getAllWriting().slice(0, RECENT_WRITING_LIMIT)
  const heroProject = getHeroProject()
  const HeroDrawing = heroProject?.heroFigure ? getDrawing(heroProject.heroFigure) : null

  return (
    <div className="max-w-wide mx-auto px-6 md:px-8 py-16">
      {/* Hero */}
      <section className="mb-20 grid items-center gap-12 md:grid-cols-[2fr_3fr]">
        <div className="min-w-0">
          <h1 className="font-display text-5xl text-brand-text tracking-display leading-tight mb-3">
            Soham Dange
          </h1>
          <p className="text-brand-muted text-base mb-6">Mechanical Engineer</p>
          <p className="text-brand-text text-lg leading-reading max-w-[540px]">
            Systems thinker. Tool builder. I work at the intersection of simulation and
            engineering architecture.
          </p>
        </div>

        {heroProject && HeroDrawing && (
          <figure className="min-w-0">
            <HeroDrawing />
            <figcaption className="mt-5 text-sm leading-reading text-brand-muted">
              {heroProject.heroCaption}{' '}
              <Link
                href={`/projects/${heroProject.slug}`}
                className="text-brand-accent underline underline-offset-4 hover:text-brand-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent active:text-brand-accent-hover transition-colors"
              >
                {heroProject.heroLinkLabel ?? heroProject.title}
              </Link>
            </figcaption>
          </figure>
        )}
      </section>

      {/* Featured Projects */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl text-brand-text tracking-display">
            Selected work
          </h2>
          <Link
            href="/projects"
            className="text-sm text-brand-muted hover:text-brand-accent focus-visible:outline-none focus-visible:text-brand-accent active:text-brand-accent transition-colors"
          >
            All projects →
          </Link>
        </div>

        {featuredProjects.map((project) => (
          <FeaturedProject key={project.slug} project={project} />
        ))}
      </section>

      {/* Recent Writing. Absent until there is a post to show. */}
      {recentWriting.length > 0 && (
        <section className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl text-brand-text tracking-display">
              Recent Writing
            </h2>
            <Link
              href="/writing"
              className="text-sm text-brand-muted hover:text-brand-accent focus-visible:outline-none focus-visible:text-brand-accent active:text-brand-accent transition-colors"
            >
              All writing →
            </Link>
          </div>
          <div className="flex flex-col divide-y divide-brand-border">
            {recentWriting.map((post) => (
              <Link
                key={post.slug}
                href={`/writing/${post.slug}`}
                className="py-5 group focus-visible:outline-none"
              >
                <div className="flex items-start justify-between gap-6">
                  <h3 className="font-display text-brand-text text-base leading-snug group-hover:text-brand-accent group-focus-visible:text-brand-accent transition-colors">
                    {post.title}
                  </h3>
                  <time className="font-mono text-xs text-brand-muted shrink-0 mt-1">
                    {post.date}
                  </time>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
