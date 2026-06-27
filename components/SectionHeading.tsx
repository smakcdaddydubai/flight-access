import Divider from "./Divider";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p
          className={`mb-4 text-xs uppercase tracking-wide2 ${
            light ? "text-gold-soft" : "text-gold"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl font-medium leading-tight sm:text-4xl md:text-[2.75rem] ${
          light ? "text-ivory" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      <Divider className="my-6" />
      {intro && (
        <p
          className={`text-base leading-relaxed ${
            light ? "text-ivory/70" : "text-charcoal/65"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
