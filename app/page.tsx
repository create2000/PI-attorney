import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TrustBar from '@/components/TrustBar'
import PracticeAreas from '@/components/PracticeAreas'
import HowItWorks from '@/components/HowItWorks'
import CaseResults from '@/components/CaseResults'
import AttorneyBio from '@/components/AttorneyBio'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { Phone } from 'lucide-react'

export default function Home() {
  return (
    <div className="relative">
      <Navbar />
      
      <main className="flex flex-col min-h-screen">
        <Hero />
        <TrustBar />
        <PracticeAreas />
        <HowItWorks />
        <CaseResults />
        <AttorneyBio />
        <Testimonials />
        <FAQ />
        <Contact />
        <Footer />
      </main>

      {/* Mobile Sticky Bottom Bar (Sticky Bottom CTA) */}
      <div className="mobile-sticky lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-accent text-white p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] border-t border-white/20">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/70">Legal Assistance 24/7</span>
            <a href="tel:5558004422" className="text-xl font-serif font-bold tracking-tight">(555) 800-4422</a>
          </div>
          <a
            href="tel:5558004422"
            className="bg-near-black text-white px-8 py-4 font-black uppercase tracking-[0.2em] text-[10px] flex items-center shadow-xl"
          >
            <Phone className="w-4 h-4 mr-3" />
            Call Now
          </a>
        </div>
      </div>

      {/* Spacing for mobile bar */}
      <div className="mobile-sticky lg:hidden h-24 bg-near-black"></div>
    </div>
  )
}
