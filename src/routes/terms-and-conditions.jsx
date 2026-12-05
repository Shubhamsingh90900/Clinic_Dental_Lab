import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/layout/LegalPage";
export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Canine Dental Lab" },
      {
        name: "description",
        content:
          "Professional dental product quotes, lab case requirements, orders and website terms for Canine Dental Lab.",
      },
      { property: "og:title", content: "Canine Dental Lab Terms & Conditions" },
      {
        property: "og:description",
        content:
          "Terms for professional product inquiries, quotes and dental laboratory cases.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Terms,
});
function Terms() {
  return <LegalPage terms />;
}
