const results = [
  {
    amount: '$2.4M',
    type: 'Truck Accident',
    description: 'Head-on collision involving a commercial vehicle with multiple spine injuries.',
  },
  {
    amount: '$890K',
    type: 'Slip & Fall',
    description: 'Negligent maintenance of a commercial retail space leading to hip replacement.',
  },
  {
    amount: '$1.1M',
    type: 'Workplace Injury',
    description: 'Construction site accident involving heavy machinery and permanent disability.',
  },
  {
    amount: '$450K',
    type: 'Car Accident',
    description: 'Rear-end collision resulting in chronic nerve damage and lost wages.',
  },
]

export default function CaseResults() {
  return (
    <section id="results" className="py-24 md:py-40 bg-off-white relative">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-px bg-accent"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Case Outcomes</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold tracking-tight text-near-black">
              Recent Victories
            </h2>
          </div>
          <p className="text-near-black/60 font-medium max-w-xs text-sm uppercase tracking-widest leading-relaxed">
            Prior results do not guarantee a similar outcome.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {results.map((result, index) => (
            <div
              key={index}
              className="bg-near-black p-10 flex flex-col justify-between group relative overflow-hidden transition-all duration-500 hover:-translate-y-2 shadow-xl shadow-near-black/10"
            >
              {/* Subtle top amber line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-accent/20 group-hover:bg-accent transition-colors duration-500"></div>
              
              <div className="relative z-10">
                <span className="block text-4xl md:text-5xl font-serif font-bold text-accent mb-4 tracking-tighter group-hover:scale-105 transition-transform origin-left duration-500">
                  {result.amount}
                </span>
                <span className="block text-[11px] font-black uppercase tracking-[0.3em] text-foreground mb-10 border-b border-charcoal pb-4">
                  {result.type}
                </span>
                <p className="text-foreground/60 text-sm leading-relaxed font-medium min-h-20">
                  {result.description}
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-charcoal">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  Full Case Study →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
