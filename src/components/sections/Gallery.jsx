
import { useState } from "react";
import { X, ArrowLeft, ArrowRight, Expand } from "lucide-react";
import { gallery } from "@/lib/galleryData";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export function Gallery() {
  const [selected, setSelected] = useState(null);

  const item = selected === null ? undefined : gallery[selected];

  return (
    <section id="gallery" className="section-space">
      <div className="container-site">
        <SectionHeading
          center
          eyebrow="A closer look"
          title="Where craftsmanship meets technology."
          copy="A glimpse of our lab workflow, carefully chosen materials and precision products."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((g, i) => (
            <Button
              key={g.id}
              variant="ghost"
              className="gallery-button relative"
              aria-label={`View ${g.name}`}
              onClick={() => setSelected(i)}
            >
              <img
                src={g.image}
                alt={g.name}
                loading="lazy"
                className="gallery-image"
              />

              <span className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-full bg-card/90 text-deep">
                <Expand className="size-4" />
              </span>
            </Button>
          ))}
        </div>
      </div>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-w-3xl">
          <DialogTitle>{item?.name}</DialogTitle>

          <DialogDescription>
            Canine Dental Lab product and laboratory gallery.
          </DialogDescription>

          {item && (
            <img
              src={item.image}
              alt={item.name}
              className="max-h-[65vh] w-full rounded-xl object-contain"
            />
          )}

          <div className="flex justify-between">
            <Button
              variant="clinical"
              aria-label="Previous image"
              onClick={() =>
                setSelected(
                  ((selected ?? 0) + gallery.length - 1) % gallery.length
                )
              }
            >
              <ArrowLeft />
            </Button>

            <Button
              variant="clinical"
              onClick={() => setSelected(null)}
            >
              <X /> Close
            </Button>

            <Button
              variant="clinical"
              aria-label="Next image"
              onClick={() =>
                setSelected(
                  ((selected ?? 0) + 1) % gallery.length
                )
              }
            >
              <ArrowRight />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
