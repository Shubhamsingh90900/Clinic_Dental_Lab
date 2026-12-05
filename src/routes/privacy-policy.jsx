import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/layout/LegalPage";
export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Canine Dental Lab" },
      {
        name: "description",
        content:
          "Learn how Canine Dental Lab handles professional inquiries and website information.",
      },
      { property: "og:title", content: "Canine Dental Lab Privacy Policy" },
      {
        property: "og:description",
        content:
          "Information handling and privacy for our professional dental supply website.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});
function Privacy() {
  return <LegalPage />;
}
