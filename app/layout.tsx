import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Versenytar Radar | Szecsidekor',
  description: 'Versenytar elemzes dashboard',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu">
      <body className="bg-gray-950 text-white min-h-screen">{children}</body>
    </html>
  )
}
