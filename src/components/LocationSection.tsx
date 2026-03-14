import Image from 'next/image'

const distances = [
  { icon: '✈️', place: "Fa'a'ā International Airport (PPT)", time: '25 min' },
  { icon: '🏙️', place: 'Papeete City Center', time: '20 min' },
  { icon: '🏝️', place: 'Moorea Ferry Terminal', time: '15 min' },
  { icon: '🤿', place: 'Best Snorkeling Spots', time: '5 min' },
  { icon: '🍽️', place: 'Fine Dining Restaurants', time: '10 min' },
  { icon: '🛒', place: 'Supermarket & Markets', time: '8 min' },
]

export default function LocationSection() {
  return (
    <section id="location" style={{ padding: '7rem 4.5rem', background: '#FFFFFF' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4.5rem', alignItems: 'center' }}>

          {/* Text side */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
              <div style={{ width: 28, height: 1, background: '#C9A96E' }} />
              <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#A8854A' }}>Location</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.4rem,3.5vw,4rem)', fontWeight: 300, lineHeight: 1.1, marginBottom: '1rem' }}>
              Perfectly <em style={{ fontStyle: 'italic', color: '#C9A96E' }}>placed</em>
            </h2>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.85, color: '#6B6660', marginBottom: '1.5rem' }}>
              Situated on Tahiti&apos;s most coveted stretch of coastline, Villa Paradise offers direct lagoon access while remaining close to everything the island has to offer — from cultural landmarks to world-class dining.
            </p>

            <div style={{ marginTop: '1.5rem' }}>
              {distances.map((d) => (
                <div key={d.place} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.9rem 0', borderBottom: '1px solid #E2DDD6', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontFamily: 'var(--font-jost)', fontWeight: 500 }}>
                    <span>{d.icon}</span>
                    <span>{d.place}</span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.2rem', fontWeight: 500, color: '#A8854A' }}>{d.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map visual */}
          <div style={{ height: 380, overflow: 'hidden', position: 'relative', background: '#F0EDE6' }}>
            <Image
              src="https://images.unsplash.com/photo-1524673278499-4e79a744dd4c?w=900&q=80"
              alt="Tahiti aerial view"
              fill
              sizes="50vw"
              style={{ objectFit: 'cover', opacity: 0.55 }}
            />
            {/* Gold pin */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
              <div style={{
                width: 20, height: 20,
                background: '#C9A96E',
                borderRadius: '50% 50% 50% 0',
                transform: 'rotate(-45deg)',
                boxShadow: '0 4px 20px rgba(201,169,110,0.6)',
                position: 'relative',
              }}>
                <div style={{ width: 8, height: 8, background: '#FFFFFF', borderRadius: '50%', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
              </div>
            </div>
            {/* Label */}
            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', background: '#1A1A1A', color: '#FFFFFF', padding: '0.6rem 1rem', fontFamily: 'var(--font-jost)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em' }}>
              📍 Tahiti, French Polynesia
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
