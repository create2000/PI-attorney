import Link from 'next/link'

const navLinks = [
  { name: 'Practice Areas', href: '#practice-areas' },
  { name: 'Results', href: '#results' },
  { name: 'About', href: '#about' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-near-black text-foreground pt-32 pb-16 border-t border-charcoal relative overflow-hidden">
      {/* Decorative vertical lines */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-px bg-charcoal opacity-50"></div>
      
      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">
          
          {/* Brand - 4 columns */}
          <div className="lg:col-span-4">
            <Link href="/" className="font-serif text-3xl font-bold tracking-widest mb-8 block hover:text-accent transition-colors">
              HARGROVE & ASSOCIATES
            </Link>
            <p className="text-foreground/40 text-xs font-black uppercase tracking-[0.4em] mb-12 leading-relaxed">
              We Fight Until You Win.
            </p>
            <div className="flex space-x-8">
              <Link href="#" className="text-foreground/30 hover:text-accent transition-all duration-300 transform hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </Link>
              <Link href="#" className="text-foreground/30 hover:text-accent transition-all duration-300 transform hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </Link>
              <Link href="#" className="text-foreground/30 hover:text-accent transition-all duration-300 transform hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </Link>
            </div>
          </div>

          {/* Navigation - 2 columns */}
          <div className="lg:col-span-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-10">Navigation</h4>
            <ul className="space-y-5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/60 hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links - 3 columns */}
          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-10">Legal Services</h4>
            <ul className="space-y-5">
              <li><Link href="#practice-areas" className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/60 hover:text-accent transition-colors">Car Accidents</Link></li>
              <li><Link href="#practice-areas" className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/60 hover:text-accent transition-colors">Truck Accidents</Link></li>
              <li><Link href="#practice-areas" className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/60 hover:text-accent transition-colors">Wrongful Death</Link></li>
              <li><Link href="#practice-areas" className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/60 hover:text-accent transition-colors">Medical Malpractice</Link></li>
            </ul>
          </div>

          {/* Contact - 3 columns */}
          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-10">The Firm</h4>
            <address className="not-italic text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/60 leading-loose mb-8">
              1200 Justice Blvd, Suite 400 <br />
              Houston, TX 77002
            </address>
            <a href="tel:5558004422" className="text-2xl font-serif font-bold text-foreground hover:text-accent transition-colors">
              (555) 800-4422
            </a>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/30 mt-4">Available 24/7</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-charcoal flex flex-col md:flex-row items-center justify-between gap-8 text-[9px] font-black uppercase tracking-[0.3em] text-accent text-center md:text-left">
          <p>© 2025 HARGROVE & ASSOCIATES. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            <span>Attorney Advertising</span>
            <span className="hidden md:inline text-white/5">|</span>
            <span>Prior results do not guarantee similar outcomes</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
