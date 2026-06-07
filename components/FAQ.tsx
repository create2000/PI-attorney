'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    question: 'How much does it cost to hire you?',
    answer: 'We work on a contingency fee basis. You pay nothing upfront, and we only get paid if we win your case. Our fee is a percentage of the final recovery.',
  },
  {
    question: 'How long will my case take?',
    answer: 'Every case is unique. While some settle in a few months, complex litigation involving serious injuries can take over a year. We move as fast as possible without sacrificing the value of your claim.',
  },
  {
    question: 'What if the insurance company contacts me?',
    answer: 'Do not provide a statement or sign any documents. Insurance adjusters are trained to minimize payouts. Refer all communication to our office immediately.',
  },
  {
    question: 'What if I was partially at fault?',
    answer: 'Texas follows "modified comparative negligence" rules. You can still recover damages as long as you are not more than 50% responsible for the accident.',
  },
  {
    question: 'Do I need to go to court?',
    answer: 'Most cases are resolved through negotiation and settlement. However, we prepare every case for trial from day one. If the insurance company won\'t pay what\'s fair, we are ready to go to court.',
  },
  {
    question: 'How much is my case worth?',
    answer: 'Case value is determined by many factors, including medical expenses, lost earning capacity, physical pain, and emotional distress. We provide a comprehensive evaluation after investigating all aspects of your claim.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 md:py-40 bg-near-black text-foreground relative overflow-hidden">
      {/* Decorative vertical line */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-px bg-charcoal"></div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="mb-20">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-px bg-accent"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Knowledge Base</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif font-bold tracking-tight mb-8">
            Common <br />
            <span className="text-accent italic">Questions.</span>
          </h2>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`transition-all duration-500 border-b border-charcoal pb-6 ${
                openIndex === index ? 'border-accent/40' : 'border-charcoal'
              }`}
            >
              <button
                className="w-full flex items-center justify-between py-6 text-left group"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`text-xl md:text-xl font-serif font-bold tracking-tight transition-colors duration-300 ${
                  openIndex === index ? 'text-accent' : 'text-foreground hover:text-accent/80'
                }`}>
                  {faq.question}
                </span>
                <div className={`shrink-0 ml-4 p-2 transition-transform duration-500 ${
                  openIndex === index ? 'rotate-180 bg-accent text-white' : 'bg-charcoal text-accent'
                }`}>
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              
              <div
                className={`grid transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-foreground/60 text-md leading-relaxed font-medium max-w-3xl">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
