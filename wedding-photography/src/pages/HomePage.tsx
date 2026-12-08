import { ContactSection } from '../components/contact/ContactSection'
import { AboutIntro } from '../components/sections/AboutIntro'
import { EnquiryBand } from '../components/sections/EnquiryBand'
import { FeaturedStories } from '../components/sections/FeaturedStories'
import { Hero } from '../components/sections/Hero'
import { PortfolioPreview } from '../components/sections/PortfolioPreview'
import { ServicesPreview } from '../components/sections/ServicesPreview'
import { Testimonials } from '../components/sections/Testimonials'
import { WhyChooseUs } from '../components/sections/WhyChooseUs'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function HomePage() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <AboutIntro />
      <PortfolioPreview />
      <FeaturedStories />
      <ServicesPreview />
      <WhyChooseUs />
      <Testimonials />
      <EnquiryBand />
      <ContactSection />
    </>
  )
}
