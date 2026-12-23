import { CommercialFeature } from '@/components/sections/CommercialFeature'
import { HomeHero } from '@/components/sections/HomeHero'
import { ProcessLine } from '@/components/sections/ProcessLine'
import { ProjectCta } from '@/components/sections/ProjectCta'
import { ServicesStage } from '@/components/sections/ServicesStage'
import { Statement } from '@/components/sections/Statement'
import { WorkStrip } from '@/components/sections/WorkStrip'

export default function Home() {
  return (
    <>
      <HomeHero />
      <Statement />
      <WorkStrip />
      <ServicesStage />
      <CommercialFeature />
      <ProcessLine />
      <ProjectCta />
    </>
  )
}
