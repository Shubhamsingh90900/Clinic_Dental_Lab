import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";
import { validateInquiry } from "@/lib/inquiry";
const empty = {
  name: "",
  clinic: "",
  phone: "",
  email: "",
  type: "",
  message: "",
};
export function Contact() {
  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  useEffect(() => {
    function handler(e) {
      if (e instanceof CustomEvent && typeof e.detail === "string") {
        setData((d) => ({
          ...d,
          message: `I would like a quote for ${e.detail}.`,
          type: "Tool Supply",
        }));
        setStatus("idle");
      }
    }
    window.addEventListener("product-inquiry", handler);
    return () => window.removeEventListener("product-inquiry", handler);
  }, []);
  async function submit(e) {
    e.preventDefault();
    const next = validateInquiry(data);
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("success");
  }
  return (
    <section id="contact" className="section-space">
      <div className="container-site">
        <SectionHeading
          center
          eyebrow="Let’s move your practice forward"
          title="Your next great partnership starts here."
          copy="Tell us about your case, supply needs or bulk order. Let’s find the right solution together."
        />
        <div className="grid gap-12 md:grid-cols-[1.25fr_1fr]">
          <div>
            {status === "success" ? (
              <div
                role="status"
                className="rounded-2xl border border-border bg-secondary p-10"
              >
                <CheckCircle2 className="mb-4 size-10 text-deep" />
                <h3 className="text-xl font-bold">Your inquiry is ready.</h3>
                <p className="section-copy mt-3">
                  Thank you, {data.name}. This is a demonstration — your inquiry
                  has not been sent or stored. Please contact our team directly
                  once the business contact details are available.
                </p>
                <Button
                  className="mt-5"
                  onClick={() => {
                    setStatus("idle");
                    setData(empty);
                  }}
                >
                  New inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  {[
                    ["name", "Your name", "Dr. Full name"],
                    ["clinic", "Clinic / Lab name", "Your clinic or lab"],
                    ["phone", "Phone / WhatsApp", "Your contact number"],
                    ["email", "Email address", "you@clinic.com"],
                  ].map(([key, label, placeholder]) => (
                    <div key={key}>
                      <label className="field-label" htmlFor={key}>
                        {label} <span className="text-deep">*</span>
                      </label>
                      <input
                        id={key}
                        className="field"
                        value={data[key]}
                        placeholder={placeholder}
                        type={
                          key === "email"
                            ? "email"
                            : key === "phone"
                              ? "tel"
                              : "text"
                        }
                        autoComplete={
                          key === "name"
                            ? "name"
                            : key === "email"
                              ? "email"
                              : key === "phone"
                                ? "tel"
                                : "organization"
                        }
                        required
                        aria-invalid={Boolean(errors[key])}
                        aria-describedby={
                          errors[key] ? `${key}-error` : undefined
                        }
                        onChange={(e) =>
                          setData({ ...data, [key]: e.target.value })
                        }
                      />
                      {errors[key] && (
                        <p
                          id={`${key}-error`}
                          className="mt-1 text-xs text-destructive"
                        >
                          {errors[key]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-5">
                  <label htmlFor="type" className="field-label">
                    Inquiry type <span className="text-deep">*</span>
                  </label>
                  <select
                    id="type"
                    className="field"
                    value={data.type}
                    required
                    aria-invalid={Boolean(errors.type)}
                    onChange={(e) => setData({ ...data, type: e.target.value })}
                  >
                    <option value="">Select your inquiry type</option>
                    {["Tool Supply", "Lab Case", "Pickup Request"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                  {errors.type && (
                    <p className="mt-1 text-xs text-destructive">
                      {errors.type}
                    </p>
                  )}
                </div>
                <div className="mt-5">
                  <label htmlFor="message" className="field-label">
                    How can we help? <span className="text-deep">*</span>
                  </label>
                  <textarea
                    id="message"
                    className="field min-h-28"
                    placeholder="Tell us about your requirements, quantities or case details…"
                    required
                    value={data.message}
                    aria-invalid={Boolean(errors.message)}
                    onChange={(e) =>
                      setData({ ...data, message: e.target.value })
                    }
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Button
                    variant="quote"
                    size="lg"
                    type="submit"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <>
                        <LoaderCircle className="animate-spin" /> Preparing
                        inquiry…
                      </>
                    ) : (
                      <>
                        Send Inquiry <ArrowUpRight />
                      </>
                    )}
                  </Button>
                  <p className="text-[10px] text-muted-foreground">
                    Demo form · No information is sent or stored.
                  </p>
                </div>
              </form>
            )}
          </div>
          <div className="border-border md:border-l md:pl-12">
            <h3 className="mb-6 text-lg font-bold">
              We’re here for your practice.
            </h3>
            <div className="space-y-5">
              {[
                [Phone, "Call / WhatsApp", site.phone],
                [Mail, "Email us", site.email],
                [MapPin, "Visit our lab", site.address],
                [Clock, "Working hours", site.hours],
              ].map(([Icon, title, value]) => {
                const I = Icon;
                return (
                  <div key={String(title)} className="flex gap-4">
                    <span className="icon-tile">
                      <I />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold">
                        {String(title)}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {String(value)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-7 overflow-hidden rounded-xl border border-border">
              <iframe
                title="Placeholder map of India — lab location to be confirmed"
                src="https://maps.google.com/maps?q=India&t=&z=4&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="190"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <p className="bg-secondary px-3 py-2 text-[10px] text-muted-foreground">
                Placeholder location · Exact lab address to be confirmed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
