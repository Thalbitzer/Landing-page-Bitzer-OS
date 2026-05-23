import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bitzer Solutions — Nye patienter til din tandlægeklinik',
  description: 'Vi fylder din kalender med nye patienter — du betaler kun for dem, der møder op.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da">
      <body>{children}</body>
    </html>
  )
}
