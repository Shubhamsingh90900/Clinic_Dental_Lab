import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/sections/About";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Us | Canine Dental Lab" }] }),
  component: About,
});
