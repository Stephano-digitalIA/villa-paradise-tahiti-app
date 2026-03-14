'use client'

import Image from 'next/image'

const photos = [
  { src: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=1400&q=80', alt: 'Lagoon view', main: true },
  { src: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=700&q=80', alt: 'Infinity pool' },
  { src: 'https://images.unsplash.com/photo-1540202403-b7abd6747a18?w=700&q=80', alt: 'Interior' },
  { src: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=700&q=80', alt: 'Beach' },
]

export default function PhotoStrip() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr 1fr', gridTemplateRows: '320px 240px', gap: 5 }}>

      {/* Main photo */}
      <div style={{ gridRow: '1 / 3', overflow: 'hidden', position: 'relative', cursor: 'pointer' }}>
        <Image src={photos[0].src} alt={photos[0].alt} fill sizes="50vw" style={{ objectFit: 'cover', transition: 'transform 0.55s' }}
          onMouseEnter={(e) => ((e.target as HTMLImageElement).style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => ((e.target as HTMLImageElement).style.transform = 'scale(1)')} />
      </div>

      {/* Small photos */}
      {photos.slice(1).map((p) => (
        <div key={p.alt} style={{ overflow: 'hidden', position: 'relative', cursor: 'pointer' }}>
          <Image src={p.src} alt={p.alt} fill sizes="25vw" style={{ objectFit: 'cover', transition: 'transform 0.55s' }}
            onMouseEnter={(e) => ((e.target as HTMLImageElement).style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => ((e.target as HTMLImageElement).style.transform = 'scale(1)')} />
        </div>
      ))}

      {/* Gallery CTA */}
      <div style={{ background: '#1A1A1A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '0.4rem', cursor: 'pointer' }}>
        <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.2rem', fontWeight: 300, color: '#FFFFFF', lineHeight: 1 }}>+42</div>
        <div style={{ fontFamily: 'var(--font-jost)', fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#C9A96E' }}>Show All Photos</div>
      </div>

    </div>
  )
}
