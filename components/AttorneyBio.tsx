import { Award } from 'lucide-react'

const credentials = [
  'Texas State Bar',
  'Board Certified in Personal Injury',
  'Super Lawyers 2019–2024',
  'Million Dollar Advocates Forum',
]

export default function AttorneyBio() {
  return (
    <section id="about" className="py-24 md:py-40 bg-near-black text-foreground relative overflow-hidden">
      {/* Decorative large serif letter in background */}
      <div className="absolute -right-20 bottom-0 text-[40rem] font-serif font-black text-white/2 leading-none pointer-events-none select-none">
        H
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left: Image Placeholder (5 columns) */}
          <div className="lg:col-span-5 relative">
            <div className="aspect-4/5 bg-charcoal flex items-center justify-center relative group overflow-hidden border border-white/5 shadow-2xl">
              <span className="text-9xl md:text-[12rem] font-serif font-bold text-accent/10 group-hover:text-accent/20 transition-all duration-700 group-hover:scale-110">
                JH
              </span>
              
              {/* Corner Accents */}
              <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-accent/30 group-hover:border-accent transition-colors duration-500"></div>
              <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-accent/30 group-hover:border-accent transition-colors duration-500"></div>
              
              <div className="absolute inset-0 bg-linear-to-t from-near-black/80 via-transparent to-transparent opacity-60"></div>
              
              <div className="absolute bottom-10 left-10">
                <p className="text-accent font-serif italic text-2xl">James R. Hargrove</p>
                <p className="text-foreground/40 text-[10px] font-black uppercase tracking-[0.4em] mt-2">Principal Attorney</p>
              </div>
            </div>
            
            {/* Decorative Offset Frame */}
            <div className="absolute -top-6 -left-6 w-full h-full border border-accent/20 -z-10"></div>
          </div>

          {/* Right: Content (7 columns) */}
          <div className="lg:col-span-7">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-px bg-accent"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">About The Founder</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-serif font-bold tracking-tight mb-10 leading-[0.9]">
              The Advocate <br />
              <span className="text-accent italic">You Need.</span>
            </h2>
            
            <div className="space-y-8 mb-16 max-w-2xl">
              <p className="text-2xl md:text-xl font-medium leading-tight text-foreground/90 tracking-tight">
                &quot;I spent a decade defending insurance giants. Now, I use their own playbook against them.&quot;
              </p>
              <p className="text-foreground/60 leading-relaxed text-md font-medium">
                With over 22 years of trial experience and board certification in personal injury law, James R. Hargrove has built a reputation as Houston&apos;s most relentless advocate. He doesn&apos;t just settle cases—he prepares every single one for total victory in front of a jury.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5 border border-white/5">
              {credentials.map((item, index) => (
                <div key={index} className="flex items-center space-x-4 p-6 bg-charcoal/30 hover:bg-charcoal/50 transition-colors duration-300">
                  <Award className="w-6 h-6 text-accent shrink-0" />
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] leading-tight text-foreground/80">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
