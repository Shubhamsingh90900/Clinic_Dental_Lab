import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Brand } from "./Navbar";
import { site, whatsappUrl } from "@/lib/site";
import { Button } from "@/components/ui/button";
export function Footer() {
  return (
    <footer className="footer-band">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
        <div>
          <Link to="/">
            <Brand />
          </Link>
          <p className="section-copy mt-5 max-w-xs text-xs">
            Precision instruments. Trusted materials. Reliable restorations. Your partner in better
            dental practice.
          </p>
        </div>
        <div>
          <h3 className="mb-5 text-sm font-semibold">Explore</h3>
          <div className="flex flex-col gap-3 text-xs text-muted-foreground">
            {["About", "Services", "Products", "Gallery"].map((n) => (
              <a key={n} href={`/#${n.toLowerCase()}`}>
                {n} <ArrowUpRight className="ml-2 inline size-3" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-sm font-semibold">Get in touch</h3>
          <div className="space-y-3 text-xs text-muted-foreground">
            <p>{site.phone}</p>
            <p>{site.email}</p>
            <p>{site.address}</p>
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-sm font-semibold">Let’s work together.</h3>
          <p className="mb-4 text-xs leading-6 text-muted-foreground">
            Have a case or a bulk order in mind?
            <br />
            Our team is ready to help.
          </p>
          <Button asChild variant="clinical" size="sm">
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle /> Chat on WhatsApp
            </a>
          </Button>
        </div>
      </div>
      <div className="container-site flex flex-wrap justify-between gap-4 border-t border-border py-6 text-[10px] text-muted-foreground">
        <p>© 2026 {site.name}. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-and-conditions">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
