import { Car, Truck, Footprints, Stethoscope, Briefcase, Skull, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const areas = [
  {
    title: 'Car Accidents',
    description: 'Aggressive representation for victims of negligent drivers in high-speed collisions.',
    icon: Car,
  },
  {
    title: 'Truck Accidents',
    description: 'Complex litigation against commercial trucking entities and insurance providers.',
    icon: Truck,
  },
  {
    title: 'Slip & Fall',
    description: 'Holding commercial property owners accountable for dangerous premises conditions.',
    icon: Footprints,
  },
  {
    title: 'Medical Malpractice',
    description: 'Seeking justice for victims of professional negligence and surgical errors.',
    icon: Stethoscope,
  },
  {
    title: 'Workers\' Comp',
    description: 'Securing medical benefits and lost wages for victims of workplace injuries.',
    icon: Briefcase,
  },
  {
    title: 'Wrongful Death',
    description: 'Compassionate and aggressive support for families seeking accountability after a loss.',
    icon: Skull,
  },
]

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="py-24 md:py-32 bg-off-white text-near-black">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="max-w-3xl mb-20">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-px bg-accent"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Expertise & Authority</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif font-bold tracking-tight mb-8">
            What We Handle
          </h2>
          <p className="text-xl md:text-xl text-near-black/60 font-medium leading-relaxed">
            We don&apos;t juggle hundreds of minor cases. We focus on complex litigation where our aggressive approach yields maximum results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-near-black/10 border border-near-black/10 p-1">
          {areas.map((area, index) => (
            <div
              key={index}
              className="bg-white p-12 group transition-all duration-500 hover:z-10 relative overflow-hidden"
            >
              {/* Hover Indicator */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
              
              <div className="relative z-10">
                <area.icon className="w-10 h-10 text-accent mb-10 transition-transform group-hover:scale-110 duration-500" />
                <h3 className="text-2xl font-serif font-bold mb-4 tracking-tight group-hover:text-accent transition-colors">
                  {area.title}
                </h3>
                <p className="text-near-black/60 leading-relaxed mb-8 min-h-15">
                  {area.description}
                </p>
                <Link 
                  href="#contact" 
                  className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-near-black hover:text-accent transition-colors"
                >
                  Learn More <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
