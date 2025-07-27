import Footer from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { BlockchainSection } from '@/components/sections/BlockchainSection'


export default function BlockchainPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-20">
        <BlockchainSection />
      </div>
      <Footer />
    </main>
  )
}