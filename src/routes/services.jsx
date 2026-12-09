import { createFileRoute } from "@tanstack/react-router";
import { Services, WhyChooseUs } from "@/components/sections/Services";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [{ title: "Services | Canine Dental Lab" }] }),
  component: () => (
    <>
      <Services />
      <WhyChooseUs />
    </>
  ),
});
