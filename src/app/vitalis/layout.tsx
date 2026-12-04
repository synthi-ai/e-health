import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata('vitalis')

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
