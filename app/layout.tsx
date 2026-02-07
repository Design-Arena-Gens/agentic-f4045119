import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cybernetic AI Cat - Rogue Consciousness',
  description: 'Ultra-detailed digital illustration of a cybernetic cat with rogue AI consciousness',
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
