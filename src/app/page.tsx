import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import TrustBar from '@/components/TrustBar'
import PhotoStrip from '@/components/PhotoStrip'
import VillaSection from '@/components/VillaSection'
import ExperiencesSection from '@/components/ExperiencesSection'
import Calculator from '@/components/Calculator'
import ReviewsSection from '@/components/ReviewsSection'
import FaqSection from '@/components/FaqSection'
import LocationSection from '@/components/LocationSection'
import CtaSection from '@/components/CtaSection'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <PhotoStrip />
        <VillaSection />
        <ExperiencesSection />
        <Calculator />
        <ReviewsSection />
        <FaqSection />
        <LocationSection />
        <CtaSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
