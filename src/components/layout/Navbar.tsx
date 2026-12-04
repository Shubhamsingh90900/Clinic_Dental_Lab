import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
export function Brand() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-10 place-items-center rounded-xl bg-secondary text-deep">
        <svg width="25" height="28" viewBox="0 0 30 32" fill="none" aria-hidden="true">
          <path
            d="M15 5C10 1 3 4 4 12c.6 5 3 16 6 16 2 0 1-9 5-9s3 9 5 9c3 0 5.4-11 6-16 1-8-6-11-11-7Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M10 8c3 2 6 2 9 0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="text-[17px] font-bold leading-tight">
        Canine
        <span className="block text-[10px] font-medium uppercase tracking-[2px] text-deep">
          Dental Lab
        </span>
      </span>
    </span>
  );
}
export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const anchor = (name: string) => `${location.pathname === "/" ? "" : "/"}#${name.toLowerCase()}`;
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-card/95 backdrop-blur-xl">
      <div className="container-site flex h-[82px] items-center justify-between gap-5">
        <Link to="/" aria-label={site.name}>
          <Brand />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {site.nav.map((n) => (
            <a
              key={n}
              href={anchor(n)}
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-deep"
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild variant="quote" className="hidden h-10 px-5 text-xs sm:inline-flex">
            <a href={anchor("Contact")}>
              Request Quote <ArrowUpRight />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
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
          className="container-site flex flex-col gap-1 pb-5 lg:hidden"
        >
          {site.nav.map((n) => (
            <a
              key={n}
              href={anchor(n)}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm hover:bg-secondary"
            >
              {n}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
