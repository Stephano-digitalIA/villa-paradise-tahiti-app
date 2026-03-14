const items = [
  { icon: '★', text: <><strong>4.97</strong> · 47 reviews</> },
  { icon: '🏆', text: <><strong>Superhost</strong> since 2019</> },
  { icon: '💵', text: <>All prices in <strong>USD</strong></> },
  { icon: '⚡', text: <><strong>Instant</strong> confirmation</> },
  { icon: '🔒', text: <><strong>Stripe</strong> &amp; PayPal</> },
  { icon: '💬', text: <>Response in <strong>&lt; 1h</strong></> },
]

export default function TrustBar() {
  return (
    <div style={{ background: '#F0EDE6', borderBottom: '1px solid #E2DDD6', padding: '1.1rem 4.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0 2.2rem', borderRight: i < items.length - 1 ? '1px solid #E2DDD6' : 'none', fontFamily: 'var(--font-jost)', fontSize: '0.75rem', color: '#6B6660' }}>
          <span style={{ color: i === 0 ? '#C9A96E' : undefined }}>{item.icon}</span>
          <span>{item.text}</span>
        </div>
      ))}
    </div>
  )
}
