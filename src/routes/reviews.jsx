import { createFileRoute } from "@tanstack/react-router";
import { Testimonials } from "@/components/sections/Testimonials";

export const Route = createFileRoute("/reviews")({
  head: () => ({ meta: [{ title: "Reviews | Canine Dental Lab" }] }),
  component: Testimonials,
});
