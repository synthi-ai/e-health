import type { Metadata } from 'next';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SolutionsOverview from "./SolutionsOverview";

export const metadata: Metadata = {
  title: 'Solutions — Healthcare by Domain',
  description: 'Explore our healthcare solutions by domain: Care Delivery, Diagnostics, Public Health and Citizen Portal. Built on sovereign, interoperable infrastructure.',
  keywords: 'healthcare solutions, care delivery, diagnostics, public health, citizen portal, VITALIS, digital health',
  alternates: { canonical: '/solutions' },
  openGraph: {
    title: 'Solutions — Healthcare by Domain',
    description: 'Explore our healthcare solutions: Care Delivery, Diagnostics, Public Health and Citizen Portal.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Solutions — Healthcare by Domain',
    description: 'Explore our healthcare solutions: Care Delivery, Diagnostics, Public Health and Citizen Portal.',
  },
};

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <SolutionsOverview />
      <Footer />
    </main>
  );
}
