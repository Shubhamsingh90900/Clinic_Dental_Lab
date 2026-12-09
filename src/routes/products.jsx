import { createFileRoute } from "@tanstack/react-router";
import { Products } from "@/components/sections/Products";

export const Route = createFileRoute("/products")({
  head: () => ({ meta: [{ title: "Products | Canine Dental Lab" }] }),
  component: Products,
});
