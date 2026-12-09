import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Stethoscope,
  Truck,
  Wrench,
  ShieldCheck,
  FileUp,
  ReceiptText,
  Award,
  CheckCircle2,
  Clock,
  Activity,
  Sparkles,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PORTAL_URL = "https://dentalnx.com/doctor-login";

export const Route = createFileRoute("/doctor-portal")({
  head: () => ({
    meta: [
      {
        title: "Canine Dental Lab Connect – Doctor Portal | Canine Dental Lab",
      },
      {
        name: "description",
        content:
          "Connecting Doctors, Technicians & Dental Laboratory Workflows. Submit digital cases, upload STL files, track deliveries, and access invoices & warranty cards.",
      },
      {
        property: "og:title",
        content: "Canine Dental Lab Connect – Doctor Portal",
      },
      {
        property: "og:description",
        content:
          "Smart digital dental laboratory management system connecting clinics, technicians, and delivery workflows.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: DoctorPortalPage,
});

const workflowModules = [
  {
    id: "doctor",
    label: "Doctor Portal",
    badge: "For Clinics & Doctors",
    icon: Stethoscope,
    title: "Complete Clinical Case Control",
    subtitle:
      "Submit cases digitally, upload intraoral scans, schedule pickups, and access billing & warranty records anytime.",
    features: [
      "Submit new dental cases digitally with shade, tooth & material specs",
      "Upload STL files, prescriptions, and clinical photos securely",
      "Request doorstep pickup of impressions and physical models",
      "View real-time case progress and live delivery status",
      "View and download generated bills and GST-ready invoices",
      "Access verified digital warranty cards for restorations",
    ],
    preview: {
      header: "Doctor Dashboard · Active Cases",
      status: "4 Active Cases",
      cards: [
        {
          code: "CASE #CDL-2084",
          item: "Zirconia Monolith Crown (Tooth #16)",
          stage: "CAD Milling Complete",
          progress: 78,
        },
        {
          code: "CASE #CDL-2079",
          item: "E-max Layered Veneers (4 Units)",
          stage: "Out for Clinic Delivery",
          progress: 95,
        },
      ],
      quickStats: [
        { label: "STL Uploads", value: "12 Files Synced" },
        { label: "Digital Warranty", value: "Active · 10 Yrs" },
      ],
    },
  },
  {
    id: "delivery",
    label: "Delivery Management",
    badge: "Logistics & Pickup",
    icon: Truck,
    title: "Tracked Pickups & On-Time Dispatch",
    subtitle:
      "Every impression pickup and finished case delivery is logged, assigned, and updated in real time.",
    features: [
      "Receive assigned clinic pickup and restoration delivery duties",
      "View pending pickup requests and scheduled route tasks",
      "Update live case collection and clinic delivery status",
    ],
    preview: {
      header: "Logistics Console · Today's Route",
      status: "6 Stops Scheduled",
      cards: [
        {
          code: "PICKUP #PK-412",
          item: "Dr. Bhatia's Dental Clinic · Impression Box",
          stage: "Collected · En Route to Lab",
          progress: 65,
        },
        {
          code: "DROP #DL-398",
          item: "Pearl Dental Studio · Implant Screw Crown",
          stage: "Delivered & Signed",
          progress: 100,
        },
      ],
      quickStats: [
        { label: "Avg Pickup SLA", value: "< 90 Mins" },
        { label: "Chain of Custody", value: "100% Logged" },
      ],
    },
  },
  {
    id: "technician",
    label: "Technician Management",
    badge: "CAD/CAM & Ceramic Bench",
    icon: Wrench,
    title: "Structured Bench Assignments & QC",
    subtitle:
      "Technicians receive complete digital prescriptions, STL files, and milestone checklists for every restoration.",
    features: [
      "Receive dedicated technical work assignments by specialty",
      "View allocated cases, STL scans, shade notes, and clinical details",
      "Update assigned work progress across design, milling & finishing",
    ],
    preview: {
      header: "Technician Workbench · Assigned Queue",
      status: "3 Cases in Production",
      cards: [
        {
          code: "BENCH #TC-109",
          item: "DMLS CAD/CAM PFM Bridge · Shade A2",
          stage: "Porcelain Layering & Glaze",
          progress: 82,
        },
        {
          code: "BENCH #TC-114",
          item: "Custom Implant Abutment + Crown",
          stage: "3D CAD Design Verification",
          progress: 45,
        },
      ],
      quickStats: [
        { label: "Scan Compatibility", value: "STL / PLY Ready" },
        { label: "QC Checkpoints", value: "4-Stage Verified" },
      ],
    },
  },
  {
    id: "admin",
    label: "Lab Administration",
    badge: "Central Operations",
    icon: ShieldCheck,
    title: "End-to-End Laboratory Command Center",
    subtitle:
      "Unified oversight over incoming orders, technician allocation, dispatch scheduling, invoicing, and warranty issuance.",
    features: [
      "Manage all incoming digital and physical dental cases",
      "Assign pickup and delivery duties to logistics staff",
      "Assign technical work to specialized laboratory technicians",
      "Generate and manage itemized bills and invoices",
      "Generate and issue tamper-proof digital warranty cards",
      "Maintain comprehensive doctor, technician, and case records",
      "Monitor pending, ongoing, and completed cases in real time",
    ],
    preview: {
      header: "Lab Admin Overview · Live Operations",
      status: "All Systems Active",
      cards: [
        {
          code: "PIPELINE SUMMARY",
          item: "18 Ongoing · 7 Pending Pickup · 42 Completed",
          stage: "99.2% On-Time Turnaround",
          progress: 92,
        },
        {
          code: "BILLING & WARRANTY",
          item: "Auto-Invoice & Digital Warranty Issued on Dispatch",
          stage: "Synced with Doctor Portal",
          progress: 100,
        },
      ],
      quickStats: [
        { label: "Pending Cases", value: "07 Queued" },
        { label: "Completed (MTD)", value: "148 Cases" },
      ],
    },
  },
];

const steps = [
  {
    step: "01",
    icon: FileUp,
    title: "Submit Case & STL Online",
    copy: "Log in to the Doctor Portal, enter restoration specifications, upload STL scans, or schedule an impression pickup.",
  },
  {
    step: "02",
    icon: Activity,
    title: "Precision Lab Production",
    copy: "Lab Admin assigns your case to specialist technicians with live milestone updates from CAD design to final QC.",
  },
  {
    step: "03",
    icon: Award,
    title: "Delivery, Invoice & Warranty",
    copy: "Receive tracked clinic delivery along with instant digital billing and an official digital warranty card.",
  },
];

export function DoctorPortalPage() {
  const [activeTab, setActiveTab] = useState("doctor");
  const reduced = useReducedMotion();
  const currentModule =
    workflowModules.find((m) => m.id === activeTab) ?? workflowModules[0];

  const revealProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: "some" },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <div className="overflow-x-clip">
      {/* HERO BAND */}
      <section className="hero-band border-b border-border/70">
        <div className="container-site py-12 md:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.95fr]">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card/85 px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-deep uppercase shadow-2xs">
                <Sparkles className="size-3.5 text-deep" />
                Digital Dental Laboratory Management System
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl sm:leading-[1.14]">
                CANINE <span className="text-deep">DENTAL LAB</span> CONNECT
              </h1>

              <p className="mt-3 text-base font-semibold text-deep sm:text-lg">
                Connecting Doctors, Technicians &amp; Dental Laboratory
                Workflows.
              </p>

              <p className="section-copy mt-4 max-w-xl">
                Canine Dental Lab combines precision dental craftsmanship with
                smart digital technology—giving clinicians a single portal to
                submit cases, upload STL scans, track fabrication milestones,
                and manage digital invoices and warranty cards.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={PORTAL_URL}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-7 text-xs font-extrabold tracking-wider text-white uppercase shadow-md transition hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:text-sm"
                >
                  ACCESS DOCTOR PORTAL
                  <ArrowUpRight className="size-4" />
                </a>

                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-full border-primary/30 bg-card/80 px-6 text-xs font-semibold text-deep hover:bg-secondary sm:text-sm"
                >
                  <Link to="/contact">Request Clinic Onboarding</Link>
                </Button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-semibold text-foreground/80">
                <span className="flex items-center gap-1.5">
                  <Lock className="size-3.5 text-deep" /> Secure Doctor Login
                </span>
                <span className="flex items-center gap-1.5">
                  <FileUp className="size-3.5 text-deep" /> STL &amp; Digital Rx
                </span>
                <span className="flex items-center gap-1.5">
                  <ReceiptText className="size-3.5 text-deep" /> Digital Bills
                  &amp; Warranty
                </span>
              </div>
            </motion.div>

            {/* HERO DASHBOARD PREVIEW CARD */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.65,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lift-card overflow-hidden border-primary/35 bg-card p-5 sm:p-6"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-rose-400" />
                  <span className="size-2.5 rounded-full bg-amber-400" />
                  <span className="size-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-xs font-bold text-foreground">
                    dentalnx.com · Doctor Workspace
                  </span>
                </div>
                <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-bold text-deep">
                  Portal Preview
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-secondary/80 p-3">
                  <p className="text-[11px] font-semibold text-deep">
                    Active Cases
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-foreground">
                    14
                  </p>
                </div>
                <div className="rounded-xl bg-secondary/80 p-3">
                  <p className="text-[11px] font-semibold text-deep">
                    In Transit
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-foreground">
                    03
                  </p>
                </div>
                <div className="rounded-xl bg-secondary/80 p-3">
                  <p className="text-[11px] font-semibold text-deep">
                    Warranties
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-foreground">
                    28
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-border bg-muted/60 p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-foreground">
                      #CDL-2091 · Zirconia Layered Crown
                    </span>
                    <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-800">
                      QC &amp; Glazing
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <motion.div
                      initial={reduced ? false : { width: 0 }}
                      animate={{ width: "82%" }}
                      transition={{ duration: 0.8, delay: 0.25 }}
                      className="h-full rounded-full bg-blue-600"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>STL Verified · Shade A2</span>
                    <span className="font-semibold text-deep">
                      Est. Delivery: Tomorrow
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-muted/60 p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-foreground">
                      #CDL-2088 · Implant Screw Retained
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                      Delivered + Warranty
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>Invoice #INV-884 · Paid</span>
                    <span className="font-semibold text-deep">
                      Warranty ID: WRT-9921
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <a
                  href={PORTAL_URL}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-secondary py-3 text-xs font-extrabold tracking-wide text-deep uppercase transition hover:bg-blue-600 hover:text-white"
                >
                  Open Live Portal at dentalnx.com
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE 4-MODULE SYSTEM SHOWCASE */}
      <motion.section {...revealProps} className="section-space">
        <div className="container-site">
          <SectionHeading
            center
            eyebrow="Connected Ecosystem"
            title="One platform linking every stage of your case."
            copy="Explore how Canine Dental Lab Connect streamlines collaboration across Doctors, Delivery Executives, Technicians, and Lab Administration."
          />

          {/* Role Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Canine Dental Lab Connect Modules"
            className="mt-8 flex flex-wrap justify-center gap-2.5"
          >
            {workflowModules.map((mod) => {
              const Icon = mod.icon;
              const isActive = mod.id === activeTab;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(mod.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold transition sm:text-sm ${
                    isActive
                      ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                      : "border-border bg-card text-foreground hover:border-primary/50 hover:bg-secondary"
                  }`}
                >
                  <Icon className="size-4" />
                  {mod.label}
                </button>
              );
            })}
          </div>

          {/* Active Module Detail + Software Preview */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentModule.id}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid items-stretch gap-7 lg:grid-cols-[1.1fr_0.9fr]"
            >
              <div className="lift-card flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1 text-xs font-bold text-deep">
                    <currentModule.icon className="size-3.5" />
                    {currentModule.badge}
                  </span>

                  <h2 className="mt-4 text-2xl font-bold text-foreground">
                    {currentModule.title}
                  </h2>
                  <p className="section-copy mt-2">{currentModule.subtitle}</p>

                  <ul className="mt-6 space-y-3">
                    {currentModule.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-3 text-sm font-medium text-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-deep" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-border pt-5">
                  <a
                    href={PORTAL_URL}
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-extrabold tracking-wider text-white uppercase shadow-xs transition hover:bg-blue-700"
                  >
                    ACCESS DOCTOR PORTAL
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>

              {/* Dynamic Preview Panel */}
              <div className="lift-card flex flex-col justify-between bg-muted/50 p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-deep uppercase">
                        Module Preview
                      </p>
                      <h3 className="mt-0.5 text-sm font-bold text-foreground">
                        {currentModule.preview.header}
                      </h3>
                    </div>
                    <span className="rounded-full bg-card px-3 py-1 text-xs font-bold text-deep shadow-2xs">
                      {currentModule.preview.status}
                    </span>
                  </div>

                  <div className="mt-5 space-y-4">
                    {currentModule.preview.cards.map((card) => (
                      <div
                        key={card.code}
                        className="rounded-2xl border border-border bg-card p-4 shadow-2xs"
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold text-deep">
                          <span>{card.code}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="size-3" /> {card.stage}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-bold text-foreground">
                          {card.item}
                        </p>
                        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary">
                          <motion.div
                            key={`${currentModule.id}-${card.code}`}
                            initial={reduced ? false : { width: 0 }}
                            animate={{ width: `${card.progress}%` }}
                            transition={{ duration: 0.65, ease: "easeOut" }}
                            className="h-full rounded-full bg-blue-600"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {currentModule.preview.quickStats.map((st) => (
                    <div
                      key={st.label}
                      className="rounded-xl border border-border bg-card p-3.5"
                    >
                      <p className="text-[11px] font-semibold text-muted-foreground">
                        {st.label}
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-deep">
                        {st.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.section>

      {/* 3-STEP DIGITAL WORKFLOW */}
      <section className="section-space bg-muted">
        <div className="container-site">
          <motion.div {...revealProps}>
            <SectionHeading
              center
              eyebrow="How It Works"
              title="From intraoral scan to digital warranty in 3 simple steps."
              copy="Designed to save chairside time and keep your clinical team informed at every stage."
            />
          </motion.div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              return (
                <motion.article
                  key={s.step}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="lift-card p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="icon-tile">
                      <Icon />
                    </span>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-extrabold text-deep">
                      Step {s.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-foreground">
                    {s.title}
                  </h3>
                  <p className="section-copy mt-2 text-xs">{s.copy}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM PORTAL CTA BANNER */}
      <motion.section {...revealProps} className="section-space">
        <div className="container-site">
          <div className="rounded-3xl border border-primary/30 bg-gradient-to-r from-sky-50 via-blue-50 to-indigo-50 p-8 shadow-sm sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="eyebrow">Ready to Connect?</p>
                <h2 className="mt-3 text-2xl font-extrabold text-foreground sm:text-3xl">
                  Start managing your dental cases digitally with Canine Dental
                  Lab Connect.
                </h2>
                <p className="section-copy mt-2">
                  Log in with your clinic credentials to submit cases, upload
                  STL files, track deliveries, and download invoices or warranty
                  cards.
                </p>
              </div>

              <a
                href={PORTAL_URL}
                className="inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-blue-600 px-8 text-xs font-extrabold tracking-wider text-white uppercase shadow-md transition hover:-translate-y-0.5 hover:bg-blue-700 sm:text-sm"
              >
                ACCESS DOCTOR PORTAL
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}