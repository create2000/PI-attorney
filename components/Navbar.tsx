'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { name: 'Practice Areas', href: '#practice-areas' },
  { name: 'Results', href: '#results' },
  { name: 'About', href: '#about' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (isMobileMenuOpen) {
      document.documentElement.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
    } else {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  // hide mobile sticky CTA when mobile nav is open
  useEffect(() => {
    if (typeof window === 'undefined') return
    const els = Array.from(document.querySelectorAll('.mobile-sticky')) as HTMLElement[]
    if (isMobileMenuOpen) {
      els.forEach(el => { el.style.display = 'none' })
    } else {
      els.forEach(el => { el.style.display = '' })
    }
    return () => els.forEach(el => { el.style.display = '' })
  }, [isMobileMenuOpen])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-500 ${
        isScrolled 
          ? 'bg-near-black/95 backdrop-blur-md border-b border-charcoal' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl h-full">
        <div className="flex items-center justify-between h-full gap-6 md:gap-40">
          {/* Logo */}
          <Link href="/" className="font-serif text-lg md:text-xl font-bold tracking-widest text-foreground transition-transform hover:scale-[1.02] whitespace-nowrap">
            HARGROVE & ASSOCIATES
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center space-x-8">
            {navLinks.filter(link => !['Practice Areas', 'Results'].includes(link.name)).map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-bold uppercase tracking-wider text-foreground/80 hover:text-accent transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden xl:flex items-center space-x-6">
            <a
              href="tel:5558004422"
              className="flex items-center text-xs font-bold uppercase tracking-wider hover:text-accent transition-colors group"
            >
              <Phone className="w-3.5 h-3.5 mr-2 text-accent group-hover:scale-110 transition-transform" />
              (555) 800-4422
            </a>
            <Link
              href="#contact"
              className="bg-accent text-white px-6 py-2 text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-near-black transition-all duration-300 shadow-lg shadow-accent/10"
            >
              Free Consultation
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="xl:hidden text-white hover:text-accent transition-colors p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`xl:hidden fixed inset-0 right-0 top-0 w-full h-screen bg-[#0A0A0A] text-white z-[9999] transform ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 ease-in-out`}
      >
        <div className="flex flex-col justify-start h-screen px-8 py-10">
          <button
            className="absolute top-4 right-4 text-white text-2xl z-50"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>

          <nav className="mt-6 flex flex-col divide-y divide-white/10 z-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-5 px-2 text-base font-sans font-medium tracking-widest uppercase text-white hover:text-accent transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </nav>
  )
}
