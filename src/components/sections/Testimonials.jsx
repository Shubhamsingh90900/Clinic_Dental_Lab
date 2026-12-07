import { useEffect, useState } from "react";
import { Star, Quote, User, X } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PREVIEW_LENGTH = 115;

function ClientPhoto({ review, sizeClass = "size-14" }) {
  if (review.image) {
    return (
      <img
        src={review.image}
        alt={review.name}
        loading="lazy"
        className={`${sizeClass} shrink-0 rounded-full border border-border object-cover`}
      />
    );
  }

  return (
    <div
      aria-label={`${review.name} photo`}
      className={`flex ${sizeClass} shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-deep`}
    >
      {review.initials ? (
        <span className="text-xs font-bold">{review.initials}</span>
      ) : (
        <User className="size-4" />
      )}
    </div>
  );
}

function ReviewModal({ review, onClose }) {
  useEffect(() => {
    if (!review) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [review, onClose]);

  if (!review) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Review by ${review.name}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[82vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <ClientPhoto review={review} sizeClass="size-12" />
            <div>
              <h3 className="text-sm font-bold text-foreground">
                {review.name}
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {review.clinic}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close review popup"
            className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex gap-1 text-deep" aria-label="5 out of 5 stars">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="size-4 fill-current" />
              ))}
            </div>
            <Quote className="size-5 text-primary/50" />
          </div>

          <p className="section-copy text-sm leading-relaxed">
            “{review.quote}”
          </p>
        </div>
      </div>
    </div>
  );
}

function ReviewCard({ review, onSelect }) {
  const isLong = review.quote.length > PREVIEW_LENGTH;
  const displayedQuote = isLong
    ? `${review.quote.slice(0, PREVIEW_LENGTH).trimEnd()}...`
    : review.quote;

  return (
    <article className="lift-card flex h-full flex-col justify-between p-5">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex gap-1 text-deep" aria-label="5 out of 5 stars">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="size-3.5 fill-current" />
            ))}
          </div>
          <Quote className="size-5 text-primary/50" />
        </div>

        <div className="mt-4 flex items-start gap-3.5">
          <ClientPhoto review={review} sizeClass="size-14" />

          <div className="min-w-0 flex-1">
            <p className="section-copy text-[13px] leading-snug">
              “{displayedQuote}”
            </p>

            {isLong && (
              <button
                type="button"
                onClick={() => onSelect(review)}
                className="mt-1.5 inline-block text-xs font-semibold text-deep hover:underline"
              >
                Read more
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 border-t border-border pt-3">
        <h3 className="text-xs font-bold">{review.name}</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">
          {review.clinic}
        </p>
      </div>
    </article>
  );
}

export function Testimonials() {
  const [selectedReview, setSelectedReview] = useState(null);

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
            <ReviewCard key={t.name} review={t} onSelect={setSelectedReview} />
          ))}
        </div>
      </div>

      <ReviewModal
        review={selectedReview}
        onClose={() => setSelectedReview(null)}
      />
    </section>
  );
}
