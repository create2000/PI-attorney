import Link from 'next/link'
import { Phone, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-near-black pt-20 overflow-hidden">
      {/* Editorial Background Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_20%_20%,rgba(200,134,10,0.05)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/carbon-fibre.png')` }}></div>
        
        {/* Decorative Vertical Line */}
        <div className="absolute left-6 md:left-12 top-0 bottom-0 w-px bg-charcoal"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        <div className="max-w-5xl">
          {/* Accent Line Top */}
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-12 h-px bg-accent"></div>
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent">Houston&apos;s Premier Litigators</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-tight tracking-[-0.04em] mb-10">
            Injured? <br />
            <span className="text-accent italic">We Fight</span> <br />
            Until You Win.
          </h1>
          
          <p className="text-lg md:text-md text-off-white/70 font-medium max-w-2xl mb-14 leading-relaxed">
            Houston&apos;s most aggressive personal injury firm. <br className="hidden md:block" />
            We don&apos;t take a dime unless you get a check.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 mb-20">
            <Link
              href="#contact"
              className="group bg-accent text-white px-12 py-6 text-xs font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-near-black transition-all duration-500 flex items-center justify-center shadow-2xl shadow-accent/20"
            >
              Get Free Consultation
              <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <a
              href="tel:5558004422"
              className="border-2 border-foreground/10 hover:border-accent text-foreground px-12 py-[22px] text-xs font-bold uppercase tracking-[0.3em] transition-all duration-500 flex items-center justify-center group"
            >
              <Phone className="mr-3 w-4 h-4 text-accent group-hover:scale-110 transition-transform" />
              Call: (555) 800-4422
            </a>
          </div>

          {/* Trust Line (Horizontal stats)
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-charcoal pt-10">
            <div className="space-y-1">
              <p className="text-3xl md:text-4xl font-serif font-bold text-accent">22</p>
              <p className="text-[9px] uppercase tracking-[0.3em] text-foreground/50 font-black">Years Experience</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl md:text-4xl font-serif font-bold text-accent">600+</p>
              <p className="text-[9px] uppercase tracking-[0.3em] text-foreground/50 font-black">Cases Won</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl md:text-4xl font-serif font-bold text-accent">$75M+</p>
              <p className="text-[9px] uppercase tracking-[0.3em] text-foreground/50 font-black">Recovered</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl md:text-4xl font-serif font-bold text-accent">24/7</p>
              <p className="text-[9px] uppercase tracking-[0.3em] text-foreground/50 font-black">Case Reviews</p>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  )
}
