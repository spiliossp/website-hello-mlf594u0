import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'Hallo AI - AI Solutions That Scale Your Business',
  description: 'Transform your business with cutting-edge AI automation solutions. Scale faster, work smarter.',
  keywords: 'AI automation, artificial intelligence, business automation, AI agency',
  authors: [{ name: 'Hallo AI' }],
  openGraph: {
    title: 'Hallo AI - AI Solutions That Scale Your Business',
    description: 'Transform your business with cutting-edge AI automation solutions',
    type: 'website'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}