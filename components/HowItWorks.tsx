const steps = [
  {
    number: '01',
    title: 'Call Us Free',
    description: 'Our legal experts are available 24/7 to provide a comprehensive and free evaluation of your case.',
  },
  {
    number: '02',
    title: 'We Build Your Case',
    description: 'We handle the investigation, gather all critical evidence, and manage aggressive negotiations with insurers.',
  },
  {
    number: '03',
    title: 'You Get Paid',
    description: 'We don\'t stop until you win. We fight for maximum compensation for your injuries and losses.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 md:py-40 bg-near-black text-foreground relative overflow-hidden">
      {/* Editorial Background Element */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-charcoal/20 skew-x-12 translate-x-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="mb-24 flex flex-col items-start">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-px bg-accent"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Our Process</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif font-bold tracking-tight max-w-4xl leading-tight">
            Getting Compensated <br className="hidden md:block" />
            <span className="text-accent italic">Is Simple.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 lg:gap-16">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col space-y-8 group">
              <div className="flex items-baseline space-x-4">
                <span className="text-6xl md:text-6xl font-serif font-bold text-accent leading-none">
                  {step.number}
                </span>
                <div className="h-px grow bg-charcoal group-hover:bg-accent transition-colors duration-500"></div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl md:text-2xl font-serif font-bold tracking-tight group-hover:text-accent transition-colors">
                  {step.title}
                </h3>
                <p className="text-foreground/60 text-md leading-relaxed max-w-sm font-medium">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
