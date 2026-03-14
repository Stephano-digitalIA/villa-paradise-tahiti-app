'use client'

const nav = {
  Explore: ['The Villa', 'Photo Gallery', 'Day Experiences', 'Evening Experiences', 'Catering & Dining'],
  Book: ['Check Availability', 'Build Your Stay', 'Send an Inquiry', 'Reviews', 'FAQ'],
  Info: ['Location & Map', 'House Rules', 'Cancellation Policy', 'Accessibility', 'Contact Us'],
}

export default function Footer() {
  return (
    <footer style={{ background: '#0D1B2A', padding: '5rem 4.5rem 2.5rem' }}>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', maxWidth: 1200, margin: '0 auto 3.5rem' }}>

        {/* Brand col */}
        <div>
          <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.4rem', fontWeight: 400, color: '#FFFFFF', marginBottom: '1rem' }}>
            Villa Paradise Tahiti
          </div>
          <p style={{ fontSize: '0.85rem', lineHeight: 1.75, color: 'rgba(255,255,255,0.4)', marginBottom: '1.2rem' }}>
            A private 3-bedroom luxury sanctuary on the shores of Tahiti&apos;s most pristine lagoon. Book direct for the best rate and a fully curated experience.
          </p>
          <div style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: '0.95rem', color: '#C9A96E' }}>
            &ldquo;Where luxury meets paradise&rdquo;
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {[
              { icon: '📍', text: 'Tahiti, French Polynesia' },
              { icon: '📧', text: 'contact@villaparadisetahiti.com' },
              { icon: '📞', text: '+689 87 000 000' },
            ].map((item) => (
              <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-jost)', fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Nav cols */}
        {Object.entries(nav).map(([title, links]) => (
          <div key={title}>
            <h4 style={{ fontFamily: 'var(--font-jost)', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '1.3rem' }}>
              {title}
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    style={{ fontFamily: 'var(--font-jost)', fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.25s' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#C9A96E' }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)' }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

      </div>

      {/* Bottom bar */}
      <div style={{ maxWidth: 1200, margin: '0 auto', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ fontFamily: 'var(--font-jost)', fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)' }}>
          © 2026 Villa Paradise Tahiti. All rights reserved. ·{' '}
          <a href="#" style={{ color: '#C9A96E', textDecoration: 'none' }}>Privacy Policy</a>
          {' · '}
          <a href="#" style={{ color: '#C9A96E', textDecoration: 'none' }}>Terms of Service</a>
        </div>
        <div style={{ display: 'flex', gap: '1.4rem' }}>
          {['Instagram', 'Facebook', 'Airbnb', 'VRBO'].map((s) => (
            <a
              key={s}
              href="#"
              style={{ fontFamily: 'var(--font-jost)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)', textDecoration: 'none', transition: 'color 0.25s' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#C9A96E' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.2)' }}
            >
              {s}
            </a>
          ))}
        </div>
      </div>

    </footer>
  )
}
