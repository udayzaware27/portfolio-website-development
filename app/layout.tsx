import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://udayzaware.in'),
  title: 'Udaykumar Zaware — Data Analytics & Computer Vision',
  description: 'Explore the interactive 3D portfolio of Udaykumar Zaware, a Computer Engineering student in Pune focused on data analytics, business intelligence, and computer vision.',
  openGraph: {
    title: 'Udaykumar Zaware — Data Analytics & Computer Vision',
    description: 'A portfolio of data analytics, business intelligence, and hands-on computer vision projects by Udaykumar Zaware.',
    url: 'https://udayzaware.in',
    siteName: 'Udaykumar Zaware',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Udaykumar Zaware — Data Analytics & Computer Vision', description: 'Data analytics, business intelligence, and hands-on computer vision projects.' },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = { themeColor: '#0B0D0F', colorScheme: 'dark' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
