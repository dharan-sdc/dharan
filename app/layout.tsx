import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ subsets: ["latin"], variable: '--font-sans' });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'ZentroX - Dharan Hub',
  description: 'Full Stack Developer | Backend Specialist | Java, Spring Boot, React, Node.js',

  icons: {
    icon: '/icon.png',          // main favicon
    shortcut: '/icon.png',
    apple: '/icon.png',
  },

  openGraph: {
    title: 'ZentroX ',
    description: 'Dharan Hub Box',
    images: ['/icon.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
