export function SectionHeading({
  eyebrow,
  title,
  copy,
  center = false,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto mb-10 max-w-2xl text-center" : "mb-9"}>
      <p className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {copy && <p className="section-copy mt-4">{copy}</p>}
    </div>
  );
}
