const stats = [
  { value: '$75M+', label: 'Recovered for Clients' },
  { value: '600+', label: 'Cases Won' },
  { value: '22', label: 'Years Experience' },
  { value: 'ZERO', label: 'Fee Unless We Win' },
]

export default function TrustBar() {
  return (
    <section className="bg-charcoal py-16 md:py-24 border-y border-white/5 relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')]"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className={`flex flex-col items-center text-center space-y-4 lg:px-8 ${
                index !== stats.length - 1 ? 'lg:border-r lg:border-white/10' : ''
              }`}
            >
              <span className="text-xl md:text-5xl font-serif font-bold text-accent tracking-tighter leading-none">
                {stat.value}
              </span>
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-foreground leading-tight max-w-50">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
