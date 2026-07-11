import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <p className="text-accent font-body font-medium text-sm tracking-wide uppercase mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading font-semibold text-navy text-3xl md:text-4xl leading-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-textSecondary text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}
