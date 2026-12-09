import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/sections/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact Us | Canine Dental Lab" }] }),
  component: Contact,
});
