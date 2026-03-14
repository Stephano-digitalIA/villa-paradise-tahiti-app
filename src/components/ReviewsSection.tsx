'use client'

const scoreBars = [
  { label: 'Cleanliness', val: 5.0 },
  { label: 'Location', val: 4.9 },
  { label: 'Value', val: 4.8 },
  { label: 'Host', val: 5.0 },
  { label: 'Accuracy', val: 4.9 },
]

const reviews = [
  {
    initials: 'SL',
    name: 'Sarah L.',
    location: 'San Francisco, CA',
    date: 'February 2026',
    stay: '7 nights · Honeymoon',
    text: 'Absolutely magical. The infinity pool at sunset was unlike anything we\'ve ever experienced — we\'ve traveled to Bali, Maldives, and St. Barths, and this tops them all. The concierge arranged everything perfectly.',
  },
  {
    initials: 'MR',
    name: 'Michael R.',
    location: 'New York, NY',
    date: 'January 2026',
    stay: '10 nights · Family',
    text: 'We brought the whole family for our anniversary trip and it exceeded every expectation. The villa feels like a 5-star resort with the intimacy of a private home. The lagoon access was a daily highlight.',
  },
  {
    initials: 'JK',
    name: 'Jennifer K.',
    location: 'Los Angeles, CA',
    date: 'December 2025',
    stay: '5 nights · Couples',
    text: 'Worth every penny. The private chef dinner under the stars was a once-in-a-lifetime experience. We\'ve already booked again for next year. Book direct — you get a better rate and the host is incredibly responsive.',
  },
  {
    initials: 'DT',
    name: 'David T.',
    location: 'Chicago, IL',
    date: 'November 2025',
    stay: '6 nights · Group',
    text: 'Brought 6 friends for a milestone birthday. The villa handled us all comfortably. Every room is beautifully designed, and the views from every angle are stunning. The whale watching cruise was unforgettable.',
  },
]

export default function ReviewsSection() {
  return (
    <section id="reviews" style={{ padding: '7rem 4.5rem', background: '#FAFAF7' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '5rem', alignItems: 'start' }}>

          {/* Score Panel */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
              <div style={{ width: 28, height: 1, background: '#C9A96E' }} />
              <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#A8854A' }}>Guest Reviews</span>
            </div>
            <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '6rem', fontWeight: 300, lineHeight: 1, color: '#1A1A1A' }}>4.97</div>
            <div style={{ color: '#C9A96E', fontSize: '1.1rem', margin: '0.3rem 0' }}>★★★★★</div>
            <div style={{ fontFamily: 'var(--font-jost)', fontSize: '0.72rem', color: '#6B6660' }}>Based on 47 reviews</div>

            <div style={{ marginTop: '1.8rem', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {scoreBars.map((bar) => (
                <div key={bar.label} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontFamily: 'var(--font-jost)', fontSize: '0.75rem' }}>
                  <span style={{ width: 85, color: '#6B6660' }}>{bar.label}</span>
                  <div style={{ flex: 1, height: 3, background: '#E2DDD6' }}>
                    <div style={{ height: '100%', background: '#C9A96E', width: `${(bar.val / 5) * 100}%` }} />
                  </div>
                  <span style={{ fontWeight: 600, color: '#1A1A1A', width: 28 }}>{bar.val}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '2rem', padding: '1.2rem', background: '#F0EDE6', borderLeft: '3px solid #C9A96E' }}>
              <div style={{ fontFamily: 'var(--font-jost)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#A8854A', marginBottom: '0.5rem' }}>Airbnb Superhost</div>
              <div style={{ fontFamily: 'var(--font-jost)', fontSize: '0.8rem', color: '#6B6660', lineHeight: 1.6 }}>Recognized for exceptional hospitality since 2019.</div>
            </div>
          </div>

          {/* Reviews Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {reviews.map((r) => (
              <div key={r.name}
                style={{ background: '#FFFFFF', padding: '2rem', border: '1px solid #E2DDD6', transition: 'box-shadow 0.25s, border-color 0.25s', cursor: 'default' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(0,0,0,0.07)'; (e.currentTarget as HTMLElement).style.borderColor = '#C9A96E' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = 'none'; (e.currentTarget as HTMLElement).style.borderColor = '#E2DDD6' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#C9A96E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-cormorant)', fontSize: '1rem', fontWeight: 500, color: '#1A1A1A', flexShrink: 0 }}>
                      {r.initials}
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-jost)', fontSize: '0.82rem', fontWeight: 600 }}>{r.name}</div>
                      <div style={{ fontFamily: 'var(--font-jost)', fontSize: '0.7rem', color: '#6B6660' }}>{r.location}</div>
                    </div>
                  </div>
                  <span style={{ color: '#C9A96E', fontSize: '0.72rem' }}>★★★★★</span>
                </div>

                <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '3rem', color: '#C9A96E', lineHeight: 0.4, marginBottom: '0.8rem' }}>"</div>
                <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.08rem', fontStyle: 'italic', lineHeight: 1.7, color: '#1A1A1A', marginBottom: '1rem' }}>
                  {r.text}
                </p>
                <div style={{ fontFamily: 'var(--font-jost)', fontSize: '0.65rem', color: '#6B6660', letterSpacing: '0.08em' }}>{r.date}</div>
                <div style={{ display: 'inline-block', marginTop: '0.4rem', fontFamily: 'var(--font-jost)', fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', border: '1px solid #E2DDD6', padding: '0.18rem 0.6rem', color: '#6B6660' }}>
                  {r.stay}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
