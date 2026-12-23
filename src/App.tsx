import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import { Route, Routes } from 'react-router'
import { Layout } from '@/components/layout/Layout'
import About from '@/pages/About'
import Commercial from '@/pages/Commercial'
import Contact from '@/pages/Contact'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import Portfolio from '@/pages/Portfolio'
import Process from '@/pages/Process'
import ProjectDetail from '@/pages/ProjectDetail'
import ServiceDetail from '@/pages/ServiceDetail'
import Services from '@/pages/Services'

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:id" element={<ServiceDetail />} />
            <Route path="commercial" element={<Commercial />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="portfolio/:slug" element={<ProjectDetail />} />
            <Route path="process" element={<Process />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </MotionConfig>
    </LazyMotion>
  )
}
