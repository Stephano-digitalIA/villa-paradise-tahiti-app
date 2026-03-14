'use client'

import { useState } from 'react'

const items = [
  { id: 'nights', name: 'Villa Rental', detail: '$690 / night · 3-night minimum', unit: 690, min: 3, max: 30 },
  { id: 'snorkel', name: 'Lagoon Snorkeling Tour', detail: '$150 / person · guided half-day', unit: 150, min: 0, max: 8 },
  { id: 'whale', name: 'Whale Watching Cruise', detail: '$150 / person · seasonal Jul–Oct', unit: 150, min: 0, max: 8 },
  { id: 'sunset', name: 'Sunset Sailing Cruise', detail: '$150 / person · private yacht', unit: 150, min: 0, max: 8 },
  { id: 'breakfast', name: 'Daily Breakfast Service', detail: '$45 / person / day', unit: 45, min: 0, max: 8 },
  { id: 'bbq', name: 'Polynesian BBQ Evening', detail: '$150 / person · min 4 guests', unit: 150, min: 0, max: 8 },
]

export default function Calculator() {
  const [qty, setQty] = useState<Record<string, number>>({
    nights: 7, snorkel: 0, whale: 0, sunset: 0, breakfast: 0, bbq: 0,
  })

  const total = items.reduce((sum, item) => sum + item.unit * qty[item.id], 0)
  const deposit = Math.round(total * 0.3)

  function change(id: string, delta: number, min: number, max: number) {
    setQty((prev) => ({ ...prev, [id]: Math.min(max, Math.max(min, prev[id] + delta)) }))
  }

  return (
    <section id="calculator" style={{ padding: '7rem 4.5rem', background: '#FFFFFF' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
            <div style={{ width: 28, height: 1, background: '#C9A96E' }} />
            <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#A8854A' }}>Build Your Stay</span>
            <div style={{ width: 28, height: 1, background: '#C9A96E' }} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.4rem,3.5vw,4rem)', fontWeight: 300, lineHeight: 1.1 }}>
            Craft your <em style={{ fontStyle: 'italic', color: '#C9A96E' }}>perfect</em> trip
          </h2>
        </div>

        {/* Calculator Box */}
        <div style={{ maxWidth: 900, margin: '0 auto', border: '1px solid #E2DDD6', overflow: 'hidden' }}>

          {/* Head */}
          <div style={{ background: '#1A1A1A', padding: '1.6rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.6rem', fontWeight: 400, color: '#FFFFFF' }}>
              Stay Calculator
            </h3>
            <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', background: '#C9A96E', color: '#1A1A1A', padding: '0.3rem 0.9rem' }}>
              Best Price Guaranteed
            </span>
          </div>

          {/* Rows */}
          <div style={{ padding: '0 2.5rem' }}>
            {items.map((item) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.2rem 0', borderBottom: '1px solid #E2DDD6' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.88rem', fontWeight: 600, color: '#1A1A1A' }}>{item.name}</span>
                  <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.75rem', color: '#6B6660' }}>{item.detail}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.3rem', fontWeight: 500, minWidth: 80, textAlign: 'right' }}>
                    ${(item.unit * qty[item.id]).toLocaleString()}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      onClick={() => change(item.id, -1, item.min, item.max)}
                      style={{ width: 28, height: 28, border: '1px solid #E2DDD6', background: '#FAFAF7', color: '#1A1A1A', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >−</button>
                    <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.88rem', fontWeight: 700, minWidth: 18, textAlign: 'center' }}>
                      {qty[item.id]}
                    </span>
                    <button
                      onClick={() => change(item.id, +1, item.min, item.max)}
                      style={{ width: 28, height: 28, border: '1px solid #E2DDD6', background: '#FAFAF7', color: '#1A1A1A', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div style={{ background: '#F0EDE6', borderTop: '1px solid #E2DDD6', padding: '1.8rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-jost)', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#6B6660', marginBottom: '0.3rem' }}>
                Estimated Total
              </div>
              <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '3rem', fontWeight: 300, lineHeight: 1 }}>
                ${total.toLocaleString()}
              </div>
              <div style={{ fontFamily: 'var(--font-jost)', fontSize: '0.72rem', color: '#6B6660', marginTop: '0.3rem' }}>
                Deposit today (30%): <strong style={{ color: '#A8854A' }}>${deposit.toLocaleString()}</strong>
              </div>
            </div>
            <button
              style={{ background: '#C9A96E', color: '#1A1A1A', fontFamily: 'var(--font-jost)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '1.1rem 2.8rem', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#A8854A' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = '#C9A96E' }}
            >
              Reserve This Package →
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}
