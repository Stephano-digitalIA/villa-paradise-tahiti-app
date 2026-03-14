'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const links = [
  { href: '#villa', label: 'The Villa' },
  { href: '#experiences', label: 'Experiences' },
  { href: '#calculator', label: 'Build Your Stay' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: scrolled ? '1rem 4.5rem' : '1.8rem 4.5rem',
        background: scrolled ? 'rgba(250,250,247,0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        boxShadow: scrolled ? '0 1px 0 #E2DDD6' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      <Link
        href="#home"
        style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: '1.35rem',
          fontWeight: 500,
          letterSpacing: '0.06em',
          color: scrolled ? '#1A1A1A' : '#FFFFFF',
          textDecoration: 'none',
          transition: 'color 0.4s',
        }}
      >
        Villa Paradise Tahiti
      </Link>

      <ul style={{ display: 'flex', alignItems: 'center', gap: '2.5rem', listStyle: 'none' }}>
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              style={{
                fontFamily: 'var(--font-jost)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: scrolled ? '#6B6660' : 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#C9A96E')}
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = scrolled ? '#6B6660' : 'rgba(255,255,255,0.8)')
              }
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="#book"
        style={{
          fontFamily: 'var(--font-jost)',
          fontSize: '0.72rem',
          fontWeight: 700,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: '#1A1A1A',
          background: '#C9A96E',
          padding: '0.65rem 1.6rem',
          textDecoration: 'none',
          transition: 'background 0.3s',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
        }}
      >
        🔒 Book Now
      </Link>
    </nav>
  )
}
