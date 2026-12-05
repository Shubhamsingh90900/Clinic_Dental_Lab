import { Component, lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ClientOnly } from "@tanstack/react-router";
import {
  ArrowUpRight,
  MessageCircle,
  Check,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/site";
import tooth from "@/assets/hero.jpeg";
const HeroScene = lazy(() => import("@/components/three/HeroScene"));
function StaticTooth() {
  return (
    <img
      src={tooth}
      alt="Dental laboratory product"
      className="hero-fallback"
      style={{
        display: "block",
        position: "relative",
        zIndex: 1,
        width: "100%",
        height: "100%",
        objectFit: "contain",
      }}
    />
  );
}
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <StaticTooth /> : this.props.children;
  }
}
function SceneLoader() {
  const reduced = useReducedMotion();
  const [supported, setSupported] = useState(null);
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      setSupported(
        Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")),
      );
    } catch {
      setSupported(false);
    }
  }, []);
  if (reduced || supported === false) return <StaticTooth />;
  if (supported === null)
    return <div className="h-full rounded-full bg-secondary" />;
  return (
    <SceneBoundary>
      <Suspense fallback={<StaticTooth />}>
        <HeroScene />
      </Suspense>
    </SceneBoundary>
  );
}
export function Hero() {
  const reduced = useReducedMotion();
  return (
    <section id="home" className="hero-band">
      <div className="container-site hero-grid">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-3.5 py-2 text-[10px] font-semibold text-deep">
            <span className="size-1.5 rounded-full bg-primary" /> YOUR PARTNER
            IN PRECISION DENTISTRY
          </div>
          <h1 className="hero-title">
            Precision Dental
            <br />
            Instruments &<br />
            <span>Lab Solutions.</span>
          </h1>
          <p className="section-copy max-w-[460px] text-[14px]">
            Clinical-grade instruments, advanced CAD/CAM materials, and
            precision restorations. Everything your practice needs, from one
            trusted partner.
          </p>
          <div className="hero-actions mt-7 flex flex-wrap gap-3">
            <Button asChild variant="quote" size="lg">
              <a href="#contact">
                Request a Quote <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="clinical" size="lg">
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle /> Chat on WhatsApp
              </a>
            </Button>
          </div>
          <div className="hero-stats mt-10 flex items-center gap-5 text-xs">
            <div className="stat-divider">
              <strong className="block text-xl font-bold">
                2k<span className="text-deep">+</span>
              </strong>
              <span className="mt-1 block text-[10px] text-muted-foreground">
                Partner clinics
              </span>
            </div>
            <div className="stat-divider">
              <strong className="block text-xl font-bold">
                98<span className="text-deep">%</span>
              </strong>
              <span className="mt-1 block text-[10px] text-muted-foreground">
                Repeat clients
              </span>
            </div>
            <div>
              <strong className="block text-xl font-bold">
                48<span className="text-deep">-hr</span>
              </strong>
              <span className="mt-1 block text-[10px] text-muted-foreground">
                Dispatch
              </span>
            </div>
          </div>
        </motion.div>
        <div className="hero-visual">
          <div className="hero-orbit" />
          <ClientOnly fallback={<StaticTooth />}>
            <SceneLoader />
          </ClientOnly>
          <motion.div
            className="floating-label label-top"
            animate={reduced ? {} : { y: [0, -7, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <span className="icon-tile">
              <ShieldCheck />
            </span>
            <div>
              <p className="text-xs font-bold">Zirconia crowns</p>
              <p className="mt-1 text-[10px] text-muted-foreground">
                Precision. Strength. Aesthetics.
              </p>
            </div>
            <span className="ml-1 grid size-5 place-items-center rounded-full bg-lime">
              <Check className="size-3" />
            </span>
          </motion.div>
          <motion.div
            className="floating-label label-bottom"
            animate={reduced ? {} : { y: [0, 7, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <span className="icon-tile">
              <ScanLine />
            </span>
            <div>
              <p className="text-xs font-bold">Scanner compatible</p>
              <p className="mt-1 text-[10px] text-muted-foreground">
                Seamless digital workflows
              </p>
            </div>
          </motion.div>
          <p className="absolute right-3 bottom-8 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[1.5px] text-deep">
            <span className="size-1 rounded-full bg-deep" /> Crafted for
            clinical excellence
          </p>
        </div>
      </div>
    </section>
  );
}
