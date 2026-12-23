import { CommercialFeature } from '@/components/sections/CommercialFeature'
import { Experience } from '@/components/sections/Experience'
import { HomeHero } from '@/components/sections/HomeHero'
import { Materials } from '@/components/sections/Materials'
import { ProcessFeature } from '@/components/sections/ProcessFeature'
import { ProjectCta } from '@/components/sections/ProjectCta'
import { ServicesStage } from '@/components/sections/ServicesStage'
import { Testimonials } from '@/components/sections/Testimonials'
import { WorkStrip } from '@/components/sections/WorkStrip'

export default function Home() {
  return (
    <>
      <HomeHero />
      <Experience />
      <ServicesStage />
      <WorkStrip />
      <CommercialFeature />
      <Materials />
      <ProcessFeature />
      <Testimonials />
      <ProjectCta />
    </>
  )
}
