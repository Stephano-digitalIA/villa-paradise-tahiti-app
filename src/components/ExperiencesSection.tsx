'use client'

import { useState } from 'react'
import Image from 'next/image'

const tabs = [
  { id: 'day', label: '🌞 Day Experiences' },
  { id: 'night', label: '🌙 Evening Experiences' },
  { id: 'food', label: '🍽 Catering & Dining' },
]

const experiences: Record<string, { img: string; tag: string; title: string; desc: string }[]> = {
  day: [
    { img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=700&q=80', tag: 'Half Day', title: 'Lagoon Snorkeling Tour', desc: 'Guided half-day in Moorea\'s crystal lagoon. Manta rays, sharks, vibrant coral reefs. Equipment included.' },
    { img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=80', tag: 'Full Day', title: '4×4 Island Discovery', desc: 'Off-road adventure through Tahiti\'s highlands — ancient temples, waterfalls, panoramic viewpoints. Lunch included.' },
    { img: 'https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=700&q=80', tag: 'Seasonal Jul–Oct', title: 'Whale Watching Cruise', desc: 'Eco-certified 3-hour boat trip to observe humpback whales in their natural habitat.' },
  ],
  night: [
    { img: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=700&q=80', tag: '2 Hours', title: 'Sunset Sailing Cruise', desc: 'Private yacht around Tahiti\'s coast. Champagne and canapés served as the sun dips below the horizon.' },
    { img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80', tag: 'At Villa', title: 'Private Lagoon Dinner', desc: 'Romantic dinner on a floating platform. Polynesian-French fusion cuisine with wine pairing.' },
    { img: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=700&q=80', tag: 'All Year', title: 'Stargazing Experience', desc: 'Night astronomy session at the villa with a local expert guide and telescope.' },
  ],
  food: [
    { img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=700&q=80', tag: 'Daily · 8am–10am', title: 'Daily Breakfast Service', desc: 'Fresh croissants, tropical fruits, eggs, local coffee and juices — served every morning of your stay.' },
    { img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80', tag: 'Min 4 Guests', title: 'Polynesian BBQ Evening', desc: 'Traditional Tahitian feast: poisson cru, grilled fish, taro, poi. Private chef included.' },
    { img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80', tag: '5-course · Wine Pairing', title: 'Private Gourmet Dinner', desc: 'Polynesian-French fusion menu by your private chef — served at the villa under the stars.' },
  ],
}

export default function ExperiencesSection() {
  const [active, setActive] = useState('day')

  return (
    <section id="experiences" style={{ padding: '7rem 4.5rem', background: '#F0EDE6' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', gap: '2rem', flexWrap: 'wrap' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
              <div style={{ width: 28, height: 1, background: '#C9A96E' }} />
              <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#A8854A' }}>Curated Experiences</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.4rem,3.5vw,4rem)', fontWeight: 300, lineHeight: 1.1 }}>
              Beyond the <em style={{ fontStyle: 'italic', color: '#C9A96E' }}>ordinary</em>
            </h2>
          </div>
          <p style={{ maxWidth: 360, fontSize: '0.88rem', lineHeight: 1.75, color: '#6B6660', textAlign: 'right' }}>
            We&apos;ve curated Tahiti&apos;s finest experiences exclusively for Villa Paradise guests. Every moment is crafted to be unforgettable.
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid #E2DDD6', marginBottom: '2.5rem' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              style={{
                padding: '0.9rem 2rem',
                fontFamily: 'var(--font-jost)',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: active === tab.id ? '#1A1A1A' : '#6B6660',
                background: 'transparent',
                border: 'none',
                borderBottom: active === tab.id ? '2px solid #C9A96E' : '2px solid transparent',
                marginBottom: -1,
                cursor: 'pointer',
                transition: 'color 0.25s',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.8rem' }}>
          {experiences[active].map((exp) => (
            <div key={exp.title} style={{ background: '#FFFFFF', overflow: 'hidden', border: '1px solid #E2DDD6', transition: 'transform 0.3s, box-shadow 0.3s', cursor: 'pointer' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-5px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 48px rgba(0,0,0,0.1)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none' }}
            >
              <div style={{ height: 220, overflow: 'hidden', position: 'relative' }}>
                <Image src={exp.img} alt={exp.title} fill sizes="33vw" style={{ objectFit: 'cover' }} />
                <span style={{ position: 'absolute', top: '1rem', left: '1rem', fontFamily: 'var(--font-jost)', fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', background: '#C9A96E', color: '#1A1A1A', padding: '0.25rem 0.7rem' }}>
                  {exp.tag}
                </span>
              </div>
              <div style={{ padding: '1.8rem' }}>
                <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.6rem', fontWeight: 500, marginBottom: '0.4rem' }}>{exp.title}</h3>
                <p style={{ fontSize: '0.82rem', color: '#6B6660', lineHeight: 1.65, marginBottom: '1.2rem' }}>{exp.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.3rem', fontWeight: 500 }}>
                    $150 <small style={{ fontSize: '0.75rem', fontFamily: 'var(--font-jost)', color: '#6B6660' }}>/ person</small>
                  </span>
                  <button style={{ fontFamily: 'var(--font-jost)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', background: '#C9A96E', color: '#1A1A1A', padding: '0.4rem 0.9rem', border: 'none', cursor: 'pointer' }}>
                    + Add to Stay
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
