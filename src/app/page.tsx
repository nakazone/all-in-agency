import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Hand } from "@/components/Hand";
import { Sides } from "@/components/Sides";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const { contact, hand } = dictionaries.en;

// Dados estruturados: só o que a própria página já afirma.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "All In",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo-principal.svg`,
  image: `${SITE_URL}/opengraph-image.png`,
  email: contact.email,
  telephone: contact.phone,
  areaServed: ["BR", "US"],
  knowsLanguage: ["en", "pt-BR"],
  makesOffer: hand.cards.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c.name, description: c.body } })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Header />
      <main>
        <Hero />
        <Hand />
        <Sides />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
