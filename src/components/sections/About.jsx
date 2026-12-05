import { motion, useReducedMotion } from "framer-motion";
import {
  Check,
  ArrowUpRight,
  ScanLine,
  ShieldCheck,
  BadgeCheck,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { labImage } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
export function TrustStrip() {
  return (
    <div className="border-b border-border bg-card">
      <div className="container-site grid grid-cols-2 gap-y-6 py-7 md:grid-cols-4">
        {[
          [ScanLine, "Scanner compatible"],
          [ShieldCheck, "Quality tested"],
          [BadgeCheck, "Hygiene certified"],
          [Truck, "Pan-India delivery"],
        ].map(([Icon, text]) => {
          const I = Icon;
          return (
            <div
              key={String(text)}
              className="flex items-center justify-center gap-3 text-[11px] font-medium text-muted-foreground"
            >
              <I className="size-5 text-deep" />
              {String(text)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
export function About() {
  const reduced = useReducedMotion();
  return (
    <section id="about" className="section-space">
      <div className="container-site grid items-center gap-14 md:grid-cols-2">
        <div className="relative">
          <img
            src={labImage}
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
            restoration, we focus on consistent quality, hygienic handling and a
            fit you can rely on.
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
                className="flex items-center gap-2 text-[11px] font-medium"
              >
                <Check className="size-4 text-deep" />
                {t}
              </p>
            ))}
          </div>
          <div className="mt-7 flex gap-8 border-t border-border pt-6">
            {[
              [2000, "+", "Clinic partners"],
              [98, "%", "Repeat clients"],
              [48, " hr", "Dispatch target"],
            ].map(([v, suffix, l]) => (
              <motion.div
                key={String(l)}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-xl font-bold text-deep">
                  <AnimatedCounter value={Number(v)} suffix={String(suffix)} />
                </p>
                <p className="mt-1 text-[10px] text-muted-foreground">{l}</p>
              </motion.div>
            ))}
          </div>
          <Button asChild variant="link" className="mt-5 px-0 text-deep">
            <a href="#contact">
              Let’s build a partnership <ArrowUpRight />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
