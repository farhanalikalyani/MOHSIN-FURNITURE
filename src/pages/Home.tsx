import { CommercialFeature } from '@/components/sections/CommercialFeature'
import { Experience } from '@/components/sections/Experience'
import { FeaturedPortfolio } from '@/components/sections/FeaturedPortfolio'
import { FinalCta } from '@/components/sections/FinalCta'
import { HomeHero } from '@/components/sections/HomeHero'
import { Introduction } from '@/components/sections/Introduction'
import { ProcessOverview } from '@/components/sections/ProcessOverview'
import { ServicesShowcase } from '@/components/sections/ServicesShowcase'
import { WhyChoose } from '@/components/sections/WhyChoose'

export default function Home() {
  return (
    <>
      <HomeHero />
      <Introduction />
      <Experience />
      <ServicesShowcase />
      <CommercialFeature />
      <FeaturedPortfolio />
      <WhyChoose />
      <ProcessOverview />
      <FinalCta />
    </>
  )
}
