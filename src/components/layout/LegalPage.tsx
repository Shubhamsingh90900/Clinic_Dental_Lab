import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
export function LegalPage({ terms = false }: { terms?: boolean }) {
  return (
    <>
      <Navbar />
      <main className="container-site section-space">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">Canine Dental Lab</p>
          <h1 className="mt-5 text-4xl font-bold">
            {terms ? "Terms & Conditions" : "Privacy Policy"}
          </h1>
          <p className="mt-5 rounded-xl bg-secondary p-4 text-sm text-deep">
            Draft for review. This sample policy must be approved and completed with business
            details before publication.
          </p>
          <div className="legal-copy">
            {(terms
              ? [
                  [
                    "Professional use",
                    "Our website and catalog are intended for dentists, dental clinics and partner laboratories. Product suitability, clinical application and compatibility should be assessed by qualified dental professionals.",
                  ],
                  [
                    "Quotes and orders",
                    "Catalog items are illustrative. Prices, stock, minimum order quantities, taxes and delivery costs are confirmed in a written quote. A website inquiry does not place or confirm an order.",
                  ],
                  [
                    "Lab cases and compatibility",
                    "Please confirm scanner files, material, shade, implant system and required specifications before case acceptance. Case turnaround and dispatch timelines depend on complexity, materials and approved details.",
                  ],
                  [
                    "Delivery and returns",
                    "Dispatch estimates are not guaranteed delivery dates. Return, replacement, cancellation and case-remake terms will be supplied with your quote and must be approved before an order is accepted.",
                  ],
                  [
                    "Website information",
                    "Sample testimonials, catalog images and performance figures are illustrative until verified by the business. Do not rely on them as clinical advice or certification documentation.",
                  ],
                  [
                    "Contact and changes",
                    "These draft terms may change before launch. Business identity, jurisdiction and contact details will be added after verification.",
                  ],
                ]
              : [
                  [
                    "Information you provide",
                    "The inquiry form requests your name, clinic or lab name, phone number, email, inquiry type and message. In this demonstration, the form does not send or store this information.",
                  ],
                  [
                    "How information will be used",
                    "If a form service is connected, inquiry information would be used to respond to professional requests, prepare quotes and coordinate orders or cases. This policy must be updated before that service is enabled.",
                  ],
                  [
                    "Sensitive case information",
                    "Do not submit patient-identifying information or medical records through this demonstration form. Any future clinical case transfer process should be separately agreed with your practice.",
                  ],
                  [
                    "External services",
                    "Google Maps is embedded to show a placeholder location. WhatsApp links open an external service. These services apply their own privacy policies and may collect technical information when used.",
                  ],
                  [
                    "Cookies and retention",
                    "This site does not intentionally create account or inquiry storage. Any analytics, consent requirements, future retention periods and service providers must be documented before launch.",
                  ],
                  [
                    "Your questions",
                    "Contact details for privacy questions and any applicable rights requests will be added once the business confirms its phone, email and address.",
                  ],
                ]
            ).map(([title, body]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{body}</p>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
