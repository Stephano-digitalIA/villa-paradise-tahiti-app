import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost, Inter } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jost',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Villa Paradise Tahiti — Private Luxury Villa in French Polynesia',
  description:
    'Book your private paradise in Tahiti directly. Luxury villa with infinity pool, lagoon views, curated experiences. Best price guaranteed.',
  keywords: [
    'Tahiti villa rental',
    'French Polynesia luxury villa',
    'Tahiti private villa pool',
    'Tahiti vacation rental',
    'Tahiti honeymoon villa',
  ],
  openGraph: {
    title: 'Villa Paradise Tahiti',
    description: 'Your private paradise in the heart of French Polynesia.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
