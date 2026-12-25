import Link from 'next/link'
import { getDrawing } from '@/lib/project-drawings'
import type { ProjectFrontmatter } from '@/lib/mdx'

/**
 * One project on the home page: its drawing beside a short summary.
 * A project with no `homeFigure` runs as text alone.
 */
export default function FeaturedProject({ project }: { project: ProjectFrontmatter }) {
  const Drawing = project.homeFigure ? getDrawing(project.homeFigure) : null

  return (
    <article className="grid items-center gap-8 border-t border-brand-border py-12 md:grid-cols-2 md:gap-14">
      {Drawing && (
        <figure className="min-w-0">
          <Drawing />
          {project.homeFigureCaption && (
            <figcaption className="mt-3 text-sm text-brand-muted">
              {project.homeFigureCaption}
            </figcaption>
          )}
        </figure>
      )}

      <div className={Drawing ? 'min-w-0' : 'min-w-0 md:col-span-2 md:max-w-[620px]'}>
        <p className="font-mono text-xs text-brand-muted mb-3">{project.date.slice(0, 4)}</p>
        <h3 className="font-display text-2xl text-brand-text tracking-display leading-snug mb-3">
          {project.homeTitle ?? project.title}
        </h3>
        <p className="text-brand-muted leading-reading mb-4">
          {project.homeSummary ?? project.summary}
        </p>
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`Read the project: ${project.homeTitle ?? project.title}`}
          className="inline-block py-1 text-sm font-medium text-brand-accent underline underline-offset-4 hover:text-brand-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent active:text-brand-accent-hover transition-colors"
        >
          Read the project
        </Link>
      </div>
    </article>
  )
}
