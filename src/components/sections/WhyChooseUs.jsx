import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Headphones,
  ReceiptText,
  LayoutDashboard,
  Globe,
  ShieldCheck,
  Workflow,
  Award,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const whyChooseItems = [
  {
    id: "availability",
    number: "01",
    icon: Headphones,
    tag: "24/7 Availability",
    title: "Round-the-Clock Case Support",
    description:
      "Dedicated technical guidance and order coordination whenever your clinic needs assistance.",
    highlights: [
      "Responsive case & shade consultation",
      "Smooth coordination across time zones",
    ],
    ctaLabel: "Talk to our team",
    ctaTo: "/contact",
  },
  {
    id: "portal",
    number: "02",
    icon: LayoutDashboard,
    tag: "Doctor Portal",
    title: "Dedicated Clinician Portal",
    description:
      "Upload STL scans, approve CAD designs, track live restoration stages, and manage reorders in one place.",
    highlights: [
      "Direct STL & prescription submissions",
      "Invoices & digital warranty cards in one hub",
    ],
    ctaLabel: "Open Doctor Portal",
    ctaTo: "/doctor-portal",
  },
  {
    id: "billing",
    number: "03",
    icon: ReceiptText,
    tag: "Online Billing",
    title: "Seamless Digital Invoicing",
    description:
      "Instant itemized quotes, GST-ready digital invoices, and clear consolidated statements without paperwork.",
    highlights: [
      "Itemized case-wise billing clarity",
      "Easy record tracking for clinic accounts",
    ],
    ctaLabel: "Request a quote",
    ctaTo: "/contact",
  },
  {
    id: "online-services",
    number: "04",
    icon: Globe,
    tag: "Online Services",
    title: "End-to-End Digital Workflow",
    description:
      "From digital impression submission to real-time case updates and dispatch tracking—100% streamlined online.",
    highlights: [
      "Scanner-friendly digital case intake",
      "Real-time status from lab to clinic",
    ],
    ctaLabel: "Explore services",
    ctaTo: "/services",
  },
  {
    id: "transparency",
    number: "05",
    icon: ShieldCheck,
    tag: "Transparency",
    title: "Clear Pricing & Live Tracking",
    description:
      "Upfront quotes, certified materials, and milestone-by-milestone visibility with zero hidden surprises.",
    highlights: [
      "Known turnaround timelines upfront",
      "Verified restoration materials & specs",
    ],
    ctaLabel: "View products",
    ctaTo: "/products",
  },
  {
    id: "easy-process",
    number: "06",
    icon: Workflow,
    tag: "Easy Process",
    title: "Frictionless 3-Step Ordering",
    description:
      "Built for busy practices—submit your case, confirm specifications, and receive precision-fitted restorations.",
    highlights: [
      "Quick case booking & pickup requests",
      "Minimal back-and-forth for busy chairs",
    ],
    ctaLabel: "Start a case",
    ctaTo: "/doctor-portal",
  },
  {
    id: "best-services",
    number: "07",
    icon: Award,
    tag: "Best Services",
    title: "Clinical-Grade Precision & Care",
    description:
      "Strict multi-point quality checks, dependable turnaround times, and restorative craftsmanship you can trust.",
    highlights: [
      "Multi-stage fit & finish verification",
      "Craftsmanship backed by lab specialists",
    ],
    ctaLabel: "See client reviews",
    ctaTo: "/reviews",
  },
];

export function WhyChooseUs() {
  const [activeId, setActiveId] = useState(whyChooseItems[0].id);
  const activeItem =
    whyChooseItems.find((item) => item.id === activeId) ?? whyChooseItems[0];
  const ActiveIcon = activeItem.icon;

  return (
    <div id="why-choose-us" className="mt-14 border-t border-border pt-12">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Why choose us"
          title="Built around speed, clarity, and clinical trust."
          copy="Select any pillar to explore how we support modern dental practices."
        />
        <span className="inline-flex w-fit items-center rounded-full border border-primary/25 bg-secondary/70 px-3.5 py-1.5 text-xs font-bold text-deep">
          {activeItem.number} / 07 · {activeItem.tag}
        </span>
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: Interactive Spotlight Panel */}
        <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-sky-50/90 via-card to-blue-50/60 p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="icon-tile">
                <ActiveIcon />
              </span>
              <div>
                <span className="text-[11px] font-bold tracking-wider text-deep uppercase">
                  {activeItem.tag}
                </span>
                <p className="text-xs font-semibold text-muted-foreground">
                  Pillar {activeItem.number} of 07
                </p>
              </div>
            </div>
            <span className="rounded-full bg-card px-3 py-1 text-xs font-extrabold text-deep shadow-2xs">
              #{activeItem.number}
            </span>
          </div>

          <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-foreground sm:text-[26px]">
            {activeItem.title}
          </h3>
          <p className="section-copy mt-3 text-sm leading-relaxed">
            {activeItem.description}
          </p>

          <div className="mt-6 space-y-2.5 border-t border-border/80 pt-5">
            {activeItem.highlights.map((point) => (
              <div
                key={point}
                className="flex items-center gap-2.5 text-xs font-semibold text-foreground sm:text-sm"
              >
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-blue-600 text-white">
                  <Check className="size-3" />
                </span>
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <Link
              to={activeItem.ctaTo}
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-xs transition hover:bg-blue-700"
            >
              {activeItem.ctaLabel}
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* Right: Numbered Interactive Selector */}
        <div
          role="tablist"
          aria-label="Why choose Canine Dental Lab pillars"
          className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card shadow-2xs"
        >
          {whyChooseItems.map((item) => {
            const Icon = item.icon;
            const isSelected = item.id === activeItem.id;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={`group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition ${
                  isSelected
                    ? "bg-blue-600 text-white"
                    : "bg-card text-foreground hover:bg-secondary/70"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    className={`text-xs font-extrabold ${
                      isSelected ? "text-blue-100" : "text-deep"
                    }`}
                  >
                    {item.number}
                  </span>
                  <Icon
                    className={`size-4 shrink-0 ${
                      isSelected ? "text-white" : "text-deep"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{item.tag}</p>
                    <p
                      className={`truncate text-xs ${
                        isSelected ? "text-blue-100" : "text-muted-foreground"
                      }`}
                    >
                      {item.title}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  className={`size-4 shrink-0 transition-transform ${
                    isSelected
                      ? "translate-x-0.5 -translate-y-0.5 text-white"
                      : "text-muted-foreground group-hover:text-deep"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}