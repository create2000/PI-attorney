'use client'

import { useState } from 'react'
import { Phone, MapPin, Clock, Loader2, ArrowRight } from 'lucide-react'

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: null, message: '' })

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await res.json()

      if (res.ok) {
        setStatus({ type: 'success', message: result.message })
        ;(e.target as HTMLFormElement).reset()
      } else {
        setStatus({ type: 'error', message: result.error || 'Something went wrong.' })
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Failed to send message. Please call us directly.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 md:py-40 bg-off-white text-near-black relative overflow-hidden">
      {/* Editorial Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/dark-matter.png')` }}></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-28">
          
          {/* Left: Content & Form (7 columns) */}
          <div className="lg:col-span-7">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-px bg-accent"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Immediate Assistance</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-serif font-bold tracking-tight mb-12 leading-[0.95] text-near-black">
              Get Your Free <br />
              <span className="text-accent italic">Case Review.</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-10 bg-white/90 p-8 md:p-12 border border-near-black/10 shadow-lg shadow-near-black/5 rounded-4xl backdrop-blur-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label htmlFor="name" className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="e.g. James Wilson"
                    className="w-full bg-off-white border-b border-near-black/10 p-4 text-near-black placeholder:text-near-black/40 focus:border-accent outline-none transition-all duration-300"
                  />
                </div>
                <div className="space-y-3">
                  <label htmlFor="phone" className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    placeholder="(555) 000-0000"
                    className="w-full bg-off-white border-b border-near-black/10 p-4 text-near-black placeholder:text-near-black/40 focus:border-accent outline-none transition-all duration-300"
                  />
                </div>
              </div>
              
              <div className="space-y-3">
                <label htmlFor="email" className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="name@email.com"
                  className="w-full bg-off-white border-b border-near-black/10 p-4 text-near-black placeholder:text-near-black/40 focus:border-accent outline-none transition-all duration-300"
                />
              </div>

              <div className="space-y-3">
                <label htmlFor="message" className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Case Details</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us what happened..."
                  className="w-full bg-off-white border-b border-near-black/10 p-4 text-near-black placeholder:text-near-black/40 focus:border-accent outline-none transition-all duration-300 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative w-full bg-accent text-white py-6 font-bold uppercase tracking-[0.4em] text-xs hover:bg-white hover:text-near-black transition-all duration-500 overflow-hidden disabled:opacity-50"
              >
                <span className="relative z-10 flex items-center justify-center">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-3 w-5 h-5 animate-spin" />
                      SUBMITTING...
                    </>
                  ) : (
                    <>
                      REQUEST FREE CONSULTATION
                      <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </span>
              </button>

              {status.type && (
                <div className={`p-6 text-center font-bold uppercase tracking-[0.2em] text-[10px] border animate-in fade-in zoom-in duration-300 ${
                  status.type === 'success' ? 'bg-accent/10 border-accent/20 text-accent' : 'bg-red-500/10 border-red-500/20 text-red-500'
                }`}>
                  {status.message}
                </div>
              )}
            </form>
          </div>

          {/* Right: Info (5 columns) */}
          <div className="lg:col-span-5 lg:pt-40">
            <div className="space-y-16">
              <div className="grid grid-cols-1 gap-8">
                <div className="flex items-start gap-6 p-6 bg-white/90 border border-near-black/10 rounded-4xl group transition-all duration-500">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-near-black/40 mb-3">Hotline 24/7</h4>
                    <a href="tel:5558004422" className="text-2xl md:text-2xl font-serif font-bold hover:text-accent transition-colors">(555) 800-4422</a>
                  </div>
                </div>

                <div className="flex items-start gap-6 p-6 bg-white/90 border border-near-black/10 rounded-4xl group transition-all duration-500">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-near-black/40 mb-3">Headquarters</h4>
                    <p className="text-2xl md:text-2xl font-serif font-bold leading-tight">
                      1200 Justice Blvd, Ste 400 <br />
                      Houston, TX 77002
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 p-6 bg-white/90 border border-near-black/10 rounded-4xl group transition-all duration-500">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-near-black/40 mb-3">Availability</h4>
                    <p className="text-2xl md:text-2xl font-serif font-bold">Always Open for You</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-16 border-t border-near-black/10">
                <div className="p-10 bg-near-black/5 border border-near-black/10 rounded-4xl relative">
                  <div className="absolute top-0 left-0 w-1 h-full bg-accent"></div>
                  <p className="text-accent font-serif italic text-2xl mb-6">&quot;We Fight Until You Win.&quot;</p>
                  <p className="text-near-black/60 text-sm leading-relaxed font-medium">
                    Legal battles are won through strategy and persistence. We don&apos;t settle for &quot;good enough&quot;—we push until you receive the maximum compensation allowed by law.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
