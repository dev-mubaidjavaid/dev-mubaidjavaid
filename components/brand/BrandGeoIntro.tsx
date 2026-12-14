import { site } from '@/data/site'

/**
 * Always-visible, zero-motion intro for AI/SEO crawlers.
 * Kept as plain server HTML (no client wrappers, no opacity animation).
 */
export function BrandGeoIntro () {
  return (
    <article
      id='overview'
      className='border-t border-border/70 bg-white'
      aria-label='Overview'
    >
      <div className='mx-auto w-full max-w-[70ch] px-6 py-14 md:px-10 md:py-16 lg:px-12'>
        <p className='font-mono text-xs tracking-wide text-muted-foreground'>
          Overview · {site.location}
        </p>
        <h2 className='mt-3 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.02em] text-heading text-pretty'>
          Software Engineer building MERN and Next.js products for real teams.
        </h2>
        <div className='mt-6 space-y-4 text-base leading-relaxed text-body'>
          <p>
            {site.name} is a {site.role} in {site.location} focused on full-stack
            MERN and Next.js delivery. The work spans SaaS platforms, fintech
            systems, healthcare tools, and operational products — from first
            scope decisions through production launch and handover.
          </p>
          <p>
            Clients and hiring teams can inspect live case studies, delivery
            notes, and public repositories before starting a conversation. The
            goal is a maintainable codebase: clear architecture, honest
            milestones, and interfaces operators can trust day to day.
          </p>
          <p>
            Engagements include freelance, contract, and full-time collaboration.
            Remote work is available worldwide. Typical first reply is within a
            business day after you share the problem, constraints, and timeline.
          </p>
        </div>
      </div>
    </article>
  )
}
