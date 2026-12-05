import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function Testimonials() {
  return (
    <section id="reviews" className="section-space bg-muted">
      <div className="container-site">
        <SectionHeading
          center
          eyebrow="Built on lasting partnerships"
          title="Trusted by the people behind the smiles."
          copy="What partnering with Canine Dental Lab can mean for your practice."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <article key={t.name} className="lift-card p-7">
              <div className="flex items-center justify-between">
                <div
                  className="flex gap-1 text-deep"
                  aria-label="5 out of 5 stars"
                >
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="size-3.5 fill-current" />
                  ))}
                </div>
                <Quote className="size-6 text-primary/50" />
              </div>
              <p className="section-copy my-6 text-[13px]">“{t.quote}”</p>
              <div className="flex items-center gap-3 border-t border-border pt-5">
                <span className="grid size-10 place-items-center rounded-full bg-secondary text-xs font-bold text-deep">
                  {t.initials}
                </span>
                <div>
                  <h3 className="text-xs font-bold">{t.name}</h3>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {t.clinic}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-[10px] text-muted-foreground">
          Illustrative partner testimonials. Verified reviews will be added
          before launch.
        </p>
      </div>
    </section>
  );
}
