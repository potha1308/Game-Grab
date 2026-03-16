import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'GAME GRAB - Trust-Based Student Ticket Exchange',
  description: 'Buy and sell student tickets safely. University verified. Escrow protected. Zero fraud.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
