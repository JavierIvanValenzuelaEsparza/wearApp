import type { Metadata } from 'next'
import { Bebas_Neue, Inter, Permanent_Marker, Russo_One, Orbitron, Zen_Kaku_Gothic_New } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/features/theme/theme-context'
import { CartProvider } from '@/features/cart/cart-context'
import './globals.css'

const bebasNeue = Bebas_Neue({ 
  weight: '400',
  subsets: ["latin"],
  variable: '--font-bebas'
})

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const permanentMarker = Permanent_Marker({ 
  weight: '400',
  subsets: ["latin"],
  variable: '--font-marker'
})

const russoOne = Russo_One({ 
  weight: '400',
  subsets: ["latin"],
  variable: '--font-russo'
})

const orbitron = Orbitron({ 
  subsets: ["latin"],
  variable: '--font-orbitron'
})

const zenKaku = Zen_Kaku_Gothic_New({ 
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: '--font-zen'
})

export const metadata: Metadata = {
  title: 'NEON THREADS | Anime Streetwear',
  description: 'Premium streetwear inspired by anime aesthetics and Japanese street culture.',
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
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${bebasNeue.variable} ${inter.variable} ${permanentMarker.variable} ${russoOne.variable} ${orbitron.variable} ${zenKaku.variable} antialiased`}>
        <ThemeProvider initialTheme="dark-red">
          <CartProvider>
            {children}
            {process.env.NODE_ENV === 'production' && <Analytics />}
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}