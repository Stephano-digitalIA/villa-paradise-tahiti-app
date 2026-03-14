'use client'

import { useState } from 'react'

export default function BookingWidget() {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [breakdown, setBreakdown] = useState<{
    nightsLabel: string
    nightsAmt: string
    taxAmt: string
    totalAmt: string
    depAmt: string
  } | null>(null)

  function calcPrice(ci: string, co: string) {
    if (!ci || !co) return
    const nights = Math.round((new Date(co).getTime() - new Date(ci).getTime()) / 86400000)
    if (nights < 1) return
    const base = nights * 690
    const clean = 150
    const tax = Math.round((base + clean) * 0.1)
    const total = base + clean + tax
    const dep = Math.round(total * 0.3)
    setBreakdown({
      nightsLabel: `${nights} night${nights > 1 ? 's' : ''} × $690`,
      nightsAmt: `$${base.toLocaleString()}`,
      taxAmt: `$${tax.toLocaleString()}`,
      totalAmt: `$${total.toLocaleString()}`,
      depAmt: `$${dep.toLocaleString()}`,
    })
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    border: '1px solid #E2DDD6',
    background: '#FAFAF7',
    padding: '0.8rem 1rem',
    fontFamily: 'var(--font-inter)',
    fontSize: '0.88rem',
    color: '#1A1A1A',
    outline: 'none',
    marginBottom: '1rem',
  }

  const labelStyle: React.CSSProperties = {
    fontFamily: 'var(--font-jost)',
    fontSize: '0.62rem',
    fontWeight: 700,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color: '#6B6660',
    marginBottom: '0.4rem',
    display: 'block',
  }

  return (
    <div id="book" style={{ width: 400, flexShrink: 0, background: '#FFFFFF', borderLeft: '1px solid #E2DDD6', display: 'flex', flexDirection: 'column', boxShadow: '-12px 0 48px rgba(0,0,0,0.12)', position: 'relative', zIndex: 3, overflowY: 'auto' }}>
      <div style={{ padding: '2.8rem 2.5rem', flex: 1 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', paddingBottom: '1.8rem', borderBottom: '1px solid #E2DDD6', marginBottom: '2rem' }}>
          <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '3rem', fontWeight: 400, color: '#1A1A1A', lineHeight: 1 }}>
            <sup style={{ fontSize: '1.4rem', verticalAlign: 'super', fontWeight: 300 }}>$</sup>690
          </div>
          <div style={{ fontFamily: 'var(--font-jost)', fontSize: '0.72rem', color: '#6B6660', letterSpacing: '0.06em', marginTop: '0.3rem' }}>
            per night · 3 night minimum
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', marginTop: '0.6rem', fontFamily: 'var(--font-jost)', fontSize: '0.75rem', color: '#6B6660' }}>
            <span style={{ color: '#C9A96E' }}>★★★★★</span>
            <span>4.97 · 47 reviews</span>
          </div>
        </div>

        {/* Form */}
        <div>
          <label style={labelStyle}>Check-in Date</label>
          <input
            type="date"
            style={inputStyle}
            value={checkIn}
            onChange={(e) => { setCheckIn(e.target.value); calcPrice(e.target.value, checkOut) }}
          />
        </div>
        <div>
          <label style={labelStyle}>Check-out Date</label>
          <input
            type="date"
            style={inputStyle}
            value={checkOut}
            onChange={(e) => { setCheckOut(e.target.value); calcPrice(checkIn, e.target.value) }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
          <div>
            <label style={labelStyle}>Adults</label>
            <select style={{ ...inputStyle, marginBottom: 0 }}>
              <option>1</option><option defaultValue="2">2</option>
              <option>3</option><option>4</option><option>5+</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Children</label>
            <select style={{ ...inputStyle, marginBottom: 0 }}>
              <option>0</option><option>1</option><option>2</option><option>3+</option>
            </select>
          </div>
        </div>

        {/* Availability indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.65rem 1rem', background: 'rgba(45,158,107,0.07)', border: '1px solid rgba(45,158,107,0.18)', margin: '1.2rem 0' }}>
          <div className="avail-pulse" style={{ width: 7, height: 7, borderRadius: '50%', background: '#2D9E6B', flexShrink: 0 }} />
          <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.72rem', fontWeight: 600, color: '#2D9E6B' }}>
            Available — select your dates
          </span>
        </div>

        {/* Price breakdown */}
        {breakdown && (
          <div style={{ background: '#F0EDE6', padding: '1.2rem', marginBottom: '1.2rem', borderLeft: '3px solid #C9A96E' }}>
            {[
              { label: breakdown.nightsLabel, value: breakdown.nightsAmt },
              { label: 'Cleaning fee', value: '$150' },
              { label: 'Taxes & fees (~10%)', value: breakdown.taxAmt },
            ].map((row) => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-jost)', fontSize: '0.8rem', color: '#6B6660', marginBottom: '0.5rem' }}>
                <span>{row.label}</span><span>{row.value}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-jost)', fontSize: '0.88rem', fontWeight: 700, color: '#1A1A1A', borderTop: '1px solid #E2DDD6', paddingTop: '0.6rem', marginTop: '0.4rem' }}>
              <span>Total</span><span>{breakdown.totalAmt}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-jost)', fontSize: '0.8rem', fontWeight: 600, color: '#A8854A', marginTop: '0.4rem' }}>
              <span>Deposit today (30%)</span><span>{breakdown.depAmt}</span>
            </div>
          </div>
        )}

        {/* Buttons */}
        <button style={{ width: '100%', padding: '1.05rem', background: '#C9A96E', color: '#1A1A1A', fontFamily: 'var(--font-jost)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', marginBottom: '0.7rem' }}>
          Reserve Now — Pay 30% Deposit
        </button>
        <button style={{ width: '100%', padding: '0.9rem', background: 'transparent', color: '#1A1A1A', fontFamily: 'var(--font-jost)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', border: '1px solid #E2DDD6', cursor: 'pointer', marginBottom: '1.2rem' }}>
          Send an Inquiry
        </button>

        {/* Secure */}
        <div style={{ textAlign: 'center', fontFamily: 'var(--font-jost)', fontSize: '0.65rem', color: '#6B6660', lineHeight: 1.6 }}>
          Your payment is 100% secure. No card details stored on our servers.
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', marginTop: '0.5rem' }}>
            {['STRIPE', 'PAYPAL', 'SSL 256-BIT'].map((b) => (
              <span key={b} style={{ background: '#F0EDE6', border: '1px solid #E2DDD6', padding: '0.2rem 0.7rem', fontFamily: 'var(--font-jost)', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.08em', color: '#6B6660' }}>{b}</span>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
