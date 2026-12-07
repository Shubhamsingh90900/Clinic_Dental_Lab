import { createFileRoute } from "@tanstack/react-router";
import { Gallery } from "@/components/sections/Gallery";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [{ title: "Gallery | Canine Dental Lab" }],
  }),
  component: Gallery,
});
