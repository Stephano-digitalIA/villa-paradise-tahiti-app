import Link from 'next/link'
import BookingWidget from './BookingWidget'

export default function HeroSection() {
  return (
    <section id="home" style={{ display: 'flex', minHeight: '100vh', overflow: 'hidden' }}>

      {/* ── LEFT: Editorial Photo ── */}
      <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 5rem 5rem', overflow: 'hidden' }}>

        {/* Background photo */}
        <div
          className="hero-zoom"
          style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url(https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=1600&q=85)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(10,16,24,0.92) 0%, rgba(10,16,24,0.5) 45%, rgba(10,16,24,0.15) 100%)',
        }} />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 2, color: '#FFFFFF' }}>

          <div className="fade-up-1" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.2rem' }}>
            <div style={{ width: 32, height: 1, background: '#C9A96E' }} />
            <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C9A96E' }}>
              French Polynesia · Private Villa
            </span>
          </div>

          <h1
            className="fade-up-2"
            style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(3.5rem,6vw,6.5rem)', fontWeight: 300, lineHeight: 1.0, marginBottom: '1.2rem' }}
          >
            Your Private<br />
            <em style={{ fontStyle: 'italic', color: '#C9A96E' }}>Paradise</em><br />
            in Tahiti
          </h1>

          <p
            className="fade-up-3"
            style={{ fontFamily: 'var(--font-jost)', fontSize: '0.88rem', fontWeight: 300, letterSpacing: '0.05em', color: 'rgba(255,255,255,0.65)', marginBottom: '2rem', lineHeight: 1.7 }}
          >
            Luxury villa · Infinity pool · Lagoon view · Curated experiences<br />
            Book direct — best price guaranteed
          </p>

          {/* Trust chips */}
          <div className="fade-up-4" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2.2rem' }}>
            {['🔒 Secure Payment', '⚡ Instant Confirmation', '💵 Prices in USD', '✓ Free Cancellation Options'].map((chip) => (
              <span key={chip} style={{ fontFamily: 'var(--font-jost)', fontSize: '0.68rem', fontWeight: 500, color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.2)', padding: '0.35rem 0.8rem', letterSpacing: '0.05em' }}>
                {chip}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="fade-up-5" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="#book" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-jost)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#1A1A1A', background: '#C9A96E', padding: '1rem 2.2rem', textDecoration: 'none' }}>
              🗓 Check Availability
            </Link>
            <Link href="#villa" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-jost)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)', border: '1px solid rgba(255,255,255,0.25)', padding: '1rem 2rem', textDecoration: 'none' }}>
              Explore the Villa
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="fade-up-5" style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', zIndex: 2 }}>
          <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Discover</span>
          <div className="scroll-pulse" style={{ width: 1, height: 42, background: 'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />
        </div>
      </div>

      {/* ── RIGHT: Booking Widget ── */}
      <BookingWidget />

    </section>
  )
}
