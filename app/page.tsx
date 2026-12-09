import { Features } from '@/components/features'
import { FieldStatusSection } from '@/components/field-status'
import { FinalCta } from '@/components/final-cta'
import { HeroDescent } from '@/components/hero-descent'
import { HowItWorks } from '@/components/how-it-works'
import { Recommendations } from '@/components/recommendations'
import { ScrollReveal } from '@/components/scroll-reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'

export default function Page() {
  return (
    <>
      <ScrollReveal />
      <SiteNav />
      <main>
        <HeroDescent />
        <HowItWorks />
        <FieldStatusSection />
        <Features />
        <Recommendations />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
