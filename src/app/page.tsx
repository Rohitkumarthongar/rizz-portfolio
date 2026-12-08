import PortfolioHeader from '@/components/portfolio/PortfolioHeader'
import HeroPanorama from '@/components/portfolio/HeroPanorama'
import StackStrip from '@/components/portfolio/StackStrip'
import DomainCarousel from '@/components/portfolio/DomainCarousel'
import WorkflowShowcase from '@/components/portfolio/WorkflowShowcase'
import ArchitectureScrollMorph from '@/components/portfolio/ArchitectureScrollMorph'
import InteractiveCityCta from '@/components/portfolio/InteractiveCityCta'
import FaqAndContact from '@/components/portfolio/FaqAndContact'
import CurvedFooter from '@/components/portfolio/CurvedFooter'
import FloatingDock from '@/components/portfolio/FloatingDock'

export default function Home() {
  return (
    <main className="min-h-screen bg-cream text-ink relative">
      <PortfolioHeader />
      <HeroPanorama />
      <StackStrip />
      <DomainCarousel />
      <WorkflowShowcase />
      <ArchitectureScrollMorph />
      <InteractiveCityCta />
      <FaqAndContact />
      <CurvedFooter />
      <FloatingDock />
    </main>
  )
}
