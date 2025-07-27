import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Synthi-Ehealth - Building the next generation of human aware healthcare',
  description: 'Addressing preventable diseases & health disparities from space to earth. Advanced healthcare solutions with cutting-edge technology.',
  keywords: 'healthcare, space medicine, preventive care, health technology, medical innovation',
  authors: [{ name: 'Synthi-Ehealth' }],
  openGraph: {
    title: 'Synthi-Ehealth - Building the next generation of human aware healthcare',
    description: 'Addressing preventable diseases & health disparities from space to earth.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Synthi-Ehealth - Building the next generation of human aware healthcare',
    description: 'Addressing preventable diseases & health disparities from space to earth.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn(inter.className, 'bg-blue-950 text-white antialiased')}>
        {children}
      </body>
    </html>
  )
}