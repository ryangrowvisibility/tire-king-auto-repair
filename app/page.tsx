import Script from "next/script";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: "Tire King Auto Repair",
  telephone: "(916) 706-1886",
  email: "tireking0786@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6161 Power Inn Rd Suite C",
    addressLocality: "Sacramento",
    addressRegion: "CA",
    postalCode: "95824",
    addressCountry: "US",
  },
  areaServed: ["Sacramento","South Sacramento","Power Inn corridor","Lemon Hill","Florin","Meadowview","Elk Grove"],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "21" },
  sameAs: [
    "https://www.facebook.com/tireking916",
    "https://www.instagram.com/tireking916/",
    "https://www.yelp.com/biz/tire-king-sacramento-4",
  ],
};

import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Specs } from "@/components/specs";
import { Capabilities } from "@/components/capabilities";
import { VsBasic } from "@/components/vs-basic";
import { Telegram } from "@/components/telegram";
import { Procedure } from "@/components/procedure";
import { Testimonials } from "@/components/testimonials";
import { Standards } from "@/components/standards";
import { Faq } from "@/components/faq";
import { Visit } from "@/components/visit";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <>
      <Script
        id="ld-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <Specs />
        <Telegram />
        <Capabilities />
        <VsBasic />
        <Procedure />
        <Testimonials />
        <Standards />
        <Faq />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
