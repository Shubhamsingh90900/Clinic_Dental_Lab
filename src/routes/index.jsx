import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Hero } from "@/components/sections/Hero";
import { About, TrustStrip } from "@/components/sections/About";
import { Services, WhyChooseUs } from "@/components/sections/Services";
import { Products } from "@/components/sections/Products";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Canine Dental Lab | Precision Dental Instruments & Lab Solutions",
      },
      {
        name: "description",
        content:
          "Clinical-grade dental instruments, CAD/CAM and zirconia materials, and precision restorations for dentists, clinics and partner labs. Request a bulk quote or case inquiry.",
      },
      {
        property: "og:title",
        content: "Canine Dental Lab | Precision for Your Practice",
      },
      {
        property: "og:description",
        content:
          "Your trusted B2B partner for dental instruments, CAD/CAM materials and precision lab restorations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Canine Dental Lab",
          description:
            "B2B supplier of dental instruments, CAD/CAM materials and precision dental lab restorations.",
          areaServed: "India",
        }),
      },
    ],
  }),
  component: Index,
});
function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <Products />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
