export default function CtaSection() {
  return (
    <section style={{ position: 'relative', padding: '9rem 4.5rem', textAlign: 'center', overflow: 'hidden' }}>

      {/* Background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }} />
      {/* Overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(10,16,24,0.78)' }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, color: '#FFFFFF' }}>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
          <div style={{ width: 28, height: 1, background: '#C9A96E' }} />
          <span style={{ fontFamily: 'var(--font-jost)', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#C9A96E' }}>Limited Availability</span>
          <div style={{ width: 28, height: 1, background: '#C9A96E' }} />
        </div>

        <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(3rem,5vw,5.5rem)', fontWeight: 300, lineHeight: 1.05, marginBottom: '1.2rem' }}>
          Your Tahitian <em style={{ fontStyle: 'italic', color: '#C9A96E' }}>dream</em><br />awaits
        </h2>

        <p style={{ fontFamily: 'var(--font-jost)', fontSize: '0.95rem', color: 'rgba(255,255,255,0.65)', maxWidth: 520, margin: '0 auto 2.5rem', lineHeight: 1.75 }}>
          Book direct and save the Airbnb commission. Secure your dates today with a 30% deposit — no credit card stored on our servers.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="#book"
            style={{ fontFamily: 'var(--font-jost)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', background: '#C9A96E', color: '#1A1A1A', padding: '1.1rem 2.8rem', textDecoration: 'none', display: 'inline-block' }}
          >
            🗓 Check Availability
          </a>
          <a
            href="https://wa.me/68987000000"
            style={{ fontFamily: 'var(--font-jost)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', background: 'transparent', color: '#FFFFFF', padding: '1.1rem 2.8rem', border: '1px solid rgba(255,255,255,0.3)', textDecoration: 'none', display: 'inline-block' }}
          >
            💬 Ask a Question
          </a>
        </div>

        <div style={{ marginTop: '1.8rem', fontFamily: 'var(--font-jost)', fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>
          BEST RATE GUARANTEED · INSTANT CONFIRMATION · FREE CANCELLATION OPTIONS
        </div>

      </div>
    </section>
  )
}
