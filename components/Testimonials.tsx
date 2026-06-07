import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah M.',
    case: 'Car Accident Victim',
    quote: 'After my accident, I was overwhelmed. Hargrove and his team took the burden off my shoulders and fought for every penny I deserved. I couldn\'t be happier with the results.',
  },
  {
    name: 'Michael T.',
    case: 'Workplace Injury',
    quote: 'Professional, aggressive, and highly effective. They knew exactly how to handle the insurance company\'s tactics. I highly recommend them to anyone seeking justice.',
  },
  {
    name: 'Robert L.',
    case: 'Medical Malpractice',
    quote: 'Board certification matters. James understood the complexities of my medical case and didn\'t back down. He is a true advocate for his clients.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 md:py-40 bg-off-white text-near-black overflow-hidden relative">
      {/* Decorative vertical divider in background */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-near-black/5 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="max-w-3xl mb-24">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-px bg-accent"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Real Stories</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif font-bold tracking-tight">
            What Our <br />
            <span className="text-accent italic">Clients Say.</span>
          </h2>
        </div>

        {/* Mobile: Scroll, Desktop: Grid */}
        <div className="flex overflow-x-auto pb-12 md:pb-0 md:grid md:grid-cols-3 gap-8 snap-x snap-mandatory scrollbar-none">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="min-w-[85vw] md:min-w-0 bg-white p-12 flex flex-col justify-between snap-center border-l-4 border-accent shadow-2xl shadow-near-black/5"
            >
              <div>
                <div className="flex space-x-1 mb-10">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                
                <div className="relative">
                  <Quote className="absolute -top-6 -left-6 w-12 h-12 text-accent/5" />
                  <p className="text-xl font-medium leading-relaxed italic relative z-10">
                    &quot;{t.quote}&quot;
                  </p>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-near-black/5">
                <p className="font-serif font-bold text-2xl tracking-tight">{t.name}</p>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-near-black/40 mt-2">
                  {t.case}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
