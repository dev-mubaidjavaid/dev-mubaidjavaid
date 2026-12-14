import { BrandBuiltWith } from '@/components/brand/BrandBuiltWith'
import { BrandContact } from '@/components/brand/BrandContact'
import { BrandFaq } from '@/components/brand/BrandFaq'
import { BrandFitSignals } from '@/components/brand/BrandFitSignals'
import { BrandGeoIntro } from '@/components/brand/BrandGeoIntro'
import { BrandHero } from '@/components/brand/BrandHero'
import { BrandImpact } from '@/components/brand/BrandImpact'
import { BrandOpenSource } from '@/components/brand/BrandOpenSource'
import { BrandPhilosophy } from '@/components/brand/BrandPhilosophy'
import { BrandProcess } from '@/components/brand/BrandProcess'
import { BrandProof } from '@/components/brand/BrandProof'
import { BrandSelectedWork } from '@/components/brand/BrandSelectedWork'
import { BrandTechnologies } from '@/components/brand/BrandTechnologies'
import { BrandTimeline } from '@/components/brand/BrandTimeline'
import { BrandWriting } from '@/components/brand/BrandWriting'
import { HomeSectionNav } from '@/components/brand/HomeSectionNav'
import { faqPageJsonLd, pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'

export const dynamic = 'force-static'
export const revalidate = 86400

export const metadata: Metadata = pageMetadata({
  title: 'Software Engineer (MERN / Next.js)',
  description:
    'Software Engineer in Multan building full-stack MERN and Next.js products for fintech, healthcare, and SaaS. View production work and discuss your project.',
  path: '/'
})

export default function HomePage () {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageJsonLd())
        }}
      />
      <HomeSectionNav />
      <BrandHero />
      <BrandGeoIntro />
      <BrandBuiltWith />
      <BrandFitSignals />
      <BrandProof />
      <BrandSelectedWork />
      <BrandImpact />
      <BrandProcess />
      <BrandPhilosophy />
      <BrandTechnologies />
      <BrandOpenSource />
      <BrandTimeline />
      <BrandWriting />
      <BrandFaq />
      <BrandContact />
    </>
  )
}
