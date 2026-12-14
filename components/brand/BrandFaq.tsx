import { BrandSection } from '@/components/brand/system/BrandSection'
import { homeFaqs } from '@/data/site'
import { brandSpace, brandType } from '@/lib/brand-system'
import { cn } from '@/lib/utils'

/**
 * Server-rendered FAQ — visible in HTML for SEO/GEO crawlers.
 * Uses native details/summary (no client JS, keyboard accessible).
 */
export function BrandFaq () {
  return (
    <BrandSection
      id='faq'
      layout='band'
      className='min-h-0 border-t border-border/70 bg-white'
    >
      <div
        className={cn(
          'mx-auto w-full max-w-[1180px]',
          brandSpace.railX,
          'py-16 md:py-20 lg:py-24'
        )}
      >
        <p className={brandType.label}>FAQ · Hiring & delivery</p>
        <h2 className={cn('mt-3 max-w-[18ch]', brandType.title)}>
          Questions founders ask before we start.
        </h2>
        <p className={cn('mt-5', brandType.lead)}>
          Straight answers on scope, stack, remote collaboration, and how to
          evaluate fit from the work already public on this site.
        </p>

        <div className='mt-10 divide-y divide-heading/10 border-y border-heading/10'>
          {homeFaqs.map(item => (
            <details
              key={item.question}
              className='group py-5 open:pb-6 md:py-6'
            >
              <summary className='cursor-pointer list-none font-display text-lg font-semibold tracking-tight text-heading outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/40 [&::-webkit-details-marker]:hidden'>
                <span className='flex items-start justify-between gap-4'>
                  <span className='text-pretty'>{item.question}</span>
                  <span
                    className='mt-1 shrink-0 font-mono text-xs text-muted-foreground transition-transform duration-200 group-open:rotate-45'
                    aria-hidden
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className='mt-3 max-w-[62ch] text-sm leading-relaxed text-body md:text-base'>
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </BrandSection>
  )
}
