import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Instrument_Serif, Space_Grotesk } from 'next/font/google'
import { CustomCursor } from '@/components/motion/custom-cursor'
import { MotionProvider } from '@/components/motion/motion-provider'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' })
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
})
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

export const metadata: Metadata = {
  title: 'NEXUS | Sayed Hasan Dipto, Full-Stack Developer & Frontend AI Engineer',
  description:
    'NEXUS, the personal digital universe of Sayed Hasan Dipto: full-stack development, frontend engineering, and AI-powered experiments.',
  authors: [{ name: 'Sayed Hasan Dipto' }],
  keywords: ['Full-Stack Developer', 'Frontend Engineer', 'AI Engineer', 'Next.js', 'React', 'TypeScript'],
  openGraph: {
    title: 'NEXUS | Sayed Hasan Dipto',
    description: 'Where human creativity meets digital engineering.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#09090F',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${plexMono.variable} ${instrumentSerif.variable}`}>
      <body className="bg-void font-sans text-soft antialiased">
        <MotionProvider>
          <div aria-hidden="true" className="atmosphere" />
          <div aria-hidden="true" className="grain-overlay" />
          <CustomCursor />
          {children}
        </MotionProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
