import { WhyChooseUs } from "./WhyChooseUs";
import { Link } from "@tanstack/react-router";
import {
  Check,
  ArrowUpRight,
  ScanLine,
  ShieldCheck,
  BadgeCheck,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AboutImg from "@/assets/About.jpeg";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TrustStrip() {
  return (
    <div className="border-b border-border bg-card">
      <div className="container-site grid grid-cols-2 gap-y-6 py-7 md:grid-cols-4">
        {[
          [ScanLine, "Scanner compatible"],
          [ShieldCheck, "Quality tested"],
          [BadgeCheck, "ISO Certified"],
          [Truck, "Pan-India delivery"],
        ].map(([Icon, text]) => {
          const I = Icon;
          return (
            <div
              key={String(text)}
              className="flex items-center justify-center gap-3 text-xs font-bold text-foreground sm:text-sm"
            >
              <I className="size-5 shrink-0 text-deep" />
              <span>{String(text)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="section-space">
      <div className="container-site">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div className="relative">
            <img
              src={AboutImg}
              alt="Dental technician precisely finishing a zirconia crown"
              loading="lazy"
              className="photo-panel"
            />
            <div className="absolute -right-3 bottom-7 flex items-center gap-4 rounded-2xl border border-border bg-card px-6 py-5 shadow-sm">
              <span className="icon-tile">
                <BadgeCheck />
              </span>
              <div>
                <p className="text-xl font-bold">Made for precision.</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Backed by people who care.
                </p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="A partner behind every practice"
              title="Your expertise. Our precision."
              copy="Great dentistry starts with dependable tools and materials. At Canine Dental Lab, we bring careful craftsmanship and modern technology together to support the professionals behind every smile."
            />
            <p className="section-copy">
              Our technicians work with your clinical requirements, not around
              them. From selecting the right instrument to finishing a digital
              restoration, we focus on consistent quality, hygienic handling and
              a fit you can rely on.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-bold text-deep">Our vision</h3>
                <p className="section-copy mt-1 text-xs">
                  To make dependable dental tools and digital lab expertise
                  accessible to every professional practice.
                </p>
              </div>
              <div>
                <h3 className="text-xs font-bold text-deep">Our mission</h3>
                <p className="section-copy mt-1 text-xs">
                  To deliver consistent quality, clear case coordination and
                  straightforward supply partnerships.
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Experienced lab technicians",
                "Rigorous quality checks",
                "Digital-first case support",
                "Reliable supply partnerships",
              ].map((t) => (
                <p
                  key={t}
                  className="flex items-center gap-2 text-xs font-semibold text-foreground"
                >
                  <Check className="size-4 shrink-0 text-deep" />
                  <span>{t}</span>
                </p>
              ))}
            </div>

            <Button asChild variant="link" className="mt-5 px-0 text-deep">
              <Link to="/contact">
                Let’s build a partnership <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <WhyChooseUs />
      </div>
    </section>
  );
}
