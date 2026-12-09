import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Microscope,
  Layers,
  Component,
  Smile,
  ScanLine,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Target,
  Clock,
  Headphones,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";
import { services, benefits } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/button";

const serviceIcons = [Microscope, Layers, Smile, Component, ScanLine];
const benefitIcons = [
  Target,
  ScanLine,
  Clock,
  PackageCheck,
  Headphones,
  ShieldCheck,
];

export function Services() {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, []);

  const scrollByStep = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.75));
    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  return (
    <section id="services" className="section-space bg-muted">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Everything your practice needs"
            title="Complete solutions. One trusted partner."
            copy="From the tools in your hands to the restorations in your cases, we help you source with confidence."
          />

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canPrev}
              aria-label="Scroll services left"
              className="grid size-10 place-items-center rounded-full border border-border bg-card text-deep shadow-2xs transition hover:border-primary/50 hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canNext}
              aria-label="Scroll services right"
              className="grid size-10 place-items-center rounded-full border border-border bg-card text-deep shadow-2xs transition hover:border-primary/50 hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={updateScrollState}
          role="region"
          aria-label="Dental laboratory services"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") scrollByStep(-1);
            if (e.key === "ArrowRight") scrollByStep(1);
          }}
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pt-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {services.map((s, i) => {
            const Icon = serviceIcons[i] ?? Microscope;
            const indexLabel = String(i + 1).padStart(2, "0");

            return (
              <article
                key={s.name}
                className="lift-card flex w-[84%] shrink-0 snap-start flex-col justify-between p-6 sm:w-[46%] lg:w-[31.8%]"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="icon-tile">
                      <Icon />
                    </span>
                    <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-bold tracking-wider text-deep">
                      {indexLabel}
                    </span>
                  </div>

                  <h3 className="text-base font-bold leading-snug text-foreground">
                    {s.name}
                  </h3>
                  <p className="section-copy mt-3 text-xs leading-relaxed">
                    {s.description}
                  </p>
                </div>

                <Button
                  asChild
                  variant="link"
                  className="mt-6 justify-start px-0 text-xs font-semibold text-deep"
                >
                  <Link
                    to="/contact"
                    onClick={() =>
                      sessionStorage.setItem("product-inquiry", s.name)
                    }
                  >
                    Enquire <ArrowUpRight />
                  </Link>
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
            const Icon = benefitIcons[i] ?? Target;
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
