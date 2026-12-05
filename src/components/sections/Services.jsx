import {
  Microscope,
  Layers,
  Component,
  Smile,
  ScanLine,
  ArrowUpRight,
  Target,
  Clock,
  Headphones,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";
import { services, benefits } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/button";
const icons = [Microscope, Layers, Smile, Component, ScanLine];
export function Services() {
  return (
    <section id="services" className="section-space bg-muted">
      <div className="container-site">
        <SectionHeading
          center
          eyebrow="Everything your practice needs"
          title="Complete solutions. One trusted partner."
          copy="From the tools in your hands to the restorations in your cases, we help you source with confidence."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((s, i) => {
            const Icon = icons[i] ?? Microscope;
            return (
              <article key={s.name} className="lift-card flex flex-col p-6">
                <span className="icon-tile mb-6">
                  <Icon />
                </span>
                <h3 className="text-sm font-bold leading-6">{s.name}</h3>
                <p className="section-copy mt-3 flex-1 text-xs">
                  {s.description}
                </p>
                <Button
                  asChild
                  variant="link"
                  className="mt-5 justify-start px-0 text-xs text-deep"
                >
                  <a href="#contact">
                    Enquire <ArrowUpRight />
                  </a>
                </Button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function WhyChooseUs() {
  const icons = [
    Target,
    ScanLine,
    Clock,
    PackageCheck,
    Headphones,
    ShieldCheck,
  ];
  return (
    <section className="section-space bg-muted">
      <div className="container-site">
        <SectionHeading
          center
          eyebrow="The Canine difference"
          title="A better partner. A stronger practice."
          copy="Thoughtful service, technical expertise and dependable quality — built around the way you work."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(([title, copy], i) => {
            const Icon = icons[i] ?? Target;
            return (
              <article key={title} className="lift-card flex gap-4 p-6">
                <span className="icon-tile">
                  <Icon />
                </span>
                <div>
                  <h3 className="text-sm font-bold">{title}</h3>
                  <p className="section-copy mt-2 text-xs">{copy}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
