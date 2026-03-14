import Image from 'next/image'

const specs = [
  { num: '3', lbl: 'Bedrooms' },
  { num: '8', lbl: 'Max Guests' },
  { num: '∞', lbl: 'Private Pool' },
  { num: '270°', lbl: 'Lagoon View' },
]

const amenities = [
  '🏊 Private Infinity Pool', '❄️ AC in All Rooms',
  '🌊 Direct Lagoon Access', '📶 High-Speed WiFi',
  '🍳 Full Equipped Kitchen', '🔥 Outdoor BBQ',
  '🚗 Free Parking', '🌴 Tropical Garden',
]

export default function VillaSection() {
  return (
    <section id="villa" style={{ padding: '7rem 4.5rem', background: '#FAFAF7' }}>

      {/* Specs bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 1, background: '#E2DDD6', maxWidth: 1200, margin: '0 auto 3.5rem' }}>
        {specs.map((s) => (
          <div key={s.lbl} style={{ background: '#FFFFFF', padding: '1.4rem', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.2rem', fontWeight: 400, color: '#A8854A', lineHeight: 1 }}>{s.num}</div>
            <div style={{ fontFamily: 'var(--font-jost)', fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6B6660', marginTop: '0.3rem' }}>{s.lbl}</div>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start', maxWidth: 1200, margin: '0 auto' }}>

        {/* Text */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
            <div style={{ width: 28, height: 1, background: '#C9A96E' }} />
            <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#A8854A' }}>The Villa</span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.4rem,3.5vw,4rem)', fontWeight: 300, lineHeight: 1.1, marginBottom: '1.2rem' }}>
            Where luxury<br />meets <em style={{ fontStyle: 'italic', color: '#C9A96E' }}>paradise</em>
          </h2>
          <p style={{ fontSize: '0.95rem', lineHeight: 1.85, color: '#6B6660', marginBottom: '1rem' }}>
            Villa Paradise is a private 3-bedroom sanctuary on the shores of Tahiti&apos;s most pristine lagoon. With your own infinity pool, panoramic ocean views, and a dedicated concierge team, every detail is crafted for an unforgettable stay.
          </p>
          <p style={{ fontSize: '0.95rem', lineHeight: 1.85, color: '#6B6660', marginBottom: '1.8rem' }}>
            The villa accommodates up to 8 guests across three airy, elegantly appointed bedrooms — ideal for couples, honeymoons, families, or intimate groups.
          </p>

          {/* Amenities */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.7rem', marginBottom: '1.8rem' }}>
            {amenities.map((a) => (
              <div key={a} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', padding: '0.7rem 1rem', background: '#F0EDE6', fontFamily: 'var(--font-jost)', fontSize: '0.8rem', fontWeight: 500, color: '#1A1A1A' }}>
                {a}
              </div>
            ))}
          </div>

          <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-jost)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1A1A1A', borderBottom: '2px solid #C9A96E', paddingBottom: '0.25rem', textDecoration: 'none' }}>
            View All Amenities →
          </a>
        </div>

        {/* Images */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
          <div style={{ gridColumn: '1/-1', height: 300, overflow: 'hidden', position: 'relative' }}>
            <Image src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=900&q=80" alt="Pool" fill sizes="50vw" style={{ objectFit: 'cover' }} />
          </div>
          <div style={{ height: 190, overflow: 'hidden', position: 'relative' }}>
            <Image src="https://images.unsplash.com/photo-1540202403-b7abd6747a18?w=600&q=80" alt="Interior" fill sizes="25vw" style={{ objectFit: 'cover' }} />
          </div>
          <div style={{ height: 190, overflow: 'hidden', position: 'relative' }}>
            <Image src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&q=80" alt="View" fill sizes="25vw" style={{ objectFit: 'cover' }} />
          </div>
        </div>

      </div>
    </section>
  )
}
