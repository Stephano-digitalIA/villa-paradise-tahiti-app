'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'What is the minimum stay required?',
    a: 'The villa requires a minimum of 3 nights. During peak season (July–October and December–January), the minimum is 5 nights. We recommend booking 3–6 months in advance for peak periods.',
  },
  {
    q: 'How does the deposit and payment work?',
    a: 'We require a 30% deposit at booking to confirm your reservation. The remaining 70% is due 60 days before your check-in date. Payments are processed securely via Stripe or PayPal. We accept all major credit cards.',
  },
  {
    q: 'What is the cancellation policy?',
    a: 'Cancellations made 60+ days before check-in receive a full refund minus a 3% processing fee. Cancellations 30–60 days prior receive a 50% refund. Within 30 days, the deposit is non-refundable. We strongly recommend travel insurance.',
  },
  {
    q: 'Is there a concierge or property manager on-site?',
    a: 'Yes. A dedicated concierge is available daily from 8am to 8pm and on-call for emergencies 24/7. They can arrange all experiences, airport transfers, grocery stocking, and any special requests before and during your stay.',
  },
  {
    q: 'How far is the villa from the airport?',
    a: 'The villa is approximately 25 minutes from Fa\'a\'ā International Airport (PPT) in Papeete. We offer private airport transfers for $85 each way. The concierge can coordinate your arrival and departure logistics.',
  },
  {
    q: 'Are experiences and catering included in the villa rate?',
    a: 'The nightly rate covers the villa accommodation only. Experiences, private chef dinners, and catering services are available à la carte and can be added to your package during booking or after arrival. Use our Stay Calculator to estimate your total.',
  },
]

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" style={{ padding: '7rem 4.5rem', background: '#F0EDE6' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
            <div style={{ width: 28, height: 1, background: '#C9A96E' }} />
            <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#A8854A' }}>Frequently Asked</span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.4rem,3.5vw,4rem)', fontWeight: 300, lineHeight: 1.1 }}>
            Everything you <em style={{ fontStyle: 'italic', color: '#C9A96E' }}>need to know</em>
          </h2>
        </div>

        {/* FAQ Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                padding: '1.6rem 1.8rem',
                border: '1px solid #E2DDD6',
                marginTop: -1,
                marginLeft: -1,
                cursor: 'pointer',
                background: open === i ? '#FAFAF7' : '#FFFFFF',
                transition: 'background 0.2s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', fontFamily: 'var(--font-jost)', fontSize: '0.88rem', fontWeight: 600, color: '#1A1A1A' }}>
                <span>{faq.q}</span>
                <span style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '1.4rem',
                  color: '#C9A96E',
                  flexShrink: 0,
                  lineHeight: 1,
                  display: 'inline-block',
                  transform: open === i ? 'rotate(45deg)' : 'none',
                  transition: 'transform 0.25s',
                }}>+</span>
              </div>
              {open === i && (
                <p style={{ marginTop: '0.8rem', fontFamily: 'var(--font-jost)', fontSize: '0.82rem', lineHeight: 1.75, color: '#6B6660' }}>
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-jost)', fontSize: '0.88rem', color: '#6B6660', marginBottom: '1.2rem' }}>
            Still have questions? Our team responds within 1 hour.
          </p>
          <a
            href="https://wa.me/68987000000"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', fontFamily: 'var(--font-jost)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', background: '#1A1A1A', color: '#FFFFFF', padding: '0.9rem 2rem', textDecoration: 'none' }}
          >
            💬 Chat with Us on WhatsApp
          </a>
        </div>

      </div>
    </section>
  )
}
