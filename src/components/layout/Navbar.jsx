import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function Brand() {
  return (
    <span className="flex items-center gap-2">
      <img
        src="/Logo.jpeg"
        alt="Canine Dental Lab logo"
        width={48}
        height={48}
        className="size-12 shrink-0 object-contain mix-blend-multiply sm:size-[72px]"
      />

      <span className="flex flex-col leading-none">
        <span className="text-[20px] font-extrabold tracking-tight text-foreground sm:text-[24px]">
          Canine
        </span>
        <span className="mt-1 text-[11px] font-bold uppercase tracking-[2.2px] text-deep sm:text-[13px]">
          Dental Lab
        </span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-card/95 backdrop-blur-xl">
      <div className="container-site flex h-[88px] items-center justify-between gap-4">
        <Link to="/" aria-label={site.name} className="shrink-0">
          <Brand />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-sky-200/80 bg-slate-50/90 p-1.5 shadow-2xs xl:flex"
        >
          {site.nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="whitespace-nowrap rounded-full px-3.5 py-2 text-[13.5px] font-medium text-slate-700 transition-all duration-200 hover:!bg-sky-100 hover:!text-sky-950"
              activeProps={{
                className:
                  "whitespace-nowrap rounded-full !bg-sky-100/90 px-3.5 py-2 text-[13.5px] font-semibold !text-sky-950 shadow-2xs",
              }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            variant="quote"
            className="hidden h-10 shrink-0 rounded-full px-5 text-xs sm:inline-flex"
          >
            <Link to="/contact">
              Request Quote <ArrowUpRight />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="container-site flex flex-col gap-1.5 pb-5 xl:hidden"
        >
          {site.nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              onClick={() => setOpen(false)}
              className="rounded-full px-4 py-2.5 text-[15px] text-slate-700 transition-colors hover:!bg-sky-100 hover:!text-sky-950"
              activeProps={{
                className:
                  "rounded-full !bg-sky-100/90 px-4 py-2.5 text-[15px] font-semibold !text-sky-950",
              }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
