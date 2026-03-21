import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactContent from "./ContactContent";

export const metadata = {
  title: 'Contact | Synthi-Ehealth',
  description: 'Contactez notre \u00e9quipe pour une d\u00e9monstration ou pour discuter de votre projet de sant\u00e9 digitale.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <ContactContent />
      <Footer />
    </main>
  );
}
