import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { products, categories } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function Products() {
  const [category, setCategory] = useState("All");
  return (
    <section id="products" className="section-space">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading
            eyebrow="Selected for your standards"
            title="Precision in every product."
            copy="Explore our instruments, materials and custom lab solutions."
          />
          <a
            href="#contact"
            className="mb-10 flex items-center gap-2 text-xs font-semibold text-deep"
          >
            Need a bulk order? <ArrowUpRight className="size-4" />
          </a>
        </div>
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Product categories"
        >
          {categories.map((c) => (
            <Button
              key={c}
              variant={c === category ? "default" : "clinical"}
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
              className="h-9 px-5 text-xs"
            >
              {c}
            </Button>
          ))}
        </div>
        <div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          data-testid="product-grid"
        >
          {products
            .filter((p) => category === "All" || p.category === category)
            .map((p) => (
              <article key={p.name} className="lift-card overflow-hidden">
                <div className="relative">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="product-image"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-card/90 px-2.5 py-1 text-[9px] font-medium text-deep">
                    {p.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-[13px] font-bold">{p.name}</h3>
                  <p className="mt-2 text-[10px] text-muted-foreground">
                    {p.spec}
                  </p>
                  <Button
                    asChild
                    variant="link"
                    className="mt-3 h-7 px-0 text-xs text-deep"
                  >
                    <a
                      href="#contact"
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent("product-inquiry", {
                            detail: p.name,
                          }),
                        )
                      }
                    >
                      Get Price <ArrowUpRight />
                    </a>
                  </Button>
                </div>
              </article>
            ))}
        </div>
        <p className="mt-6 text-center text-[10px] text-muted-foreground">
          Specifications and availability are confirmed with your quote. Bulk
          pricing available on request.
        </p>
      </div>
    </section>
  );
}
