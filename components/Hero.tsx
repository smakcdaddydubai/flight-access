import { hero } from "@/content/site";
import { whatsappLink } from "./whatsapp";
import { WhatsAppIcon, PlaneMark } from "./icons";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${hero.backgroundImage})` }}
        aria-hidden="true"
      />
      {/* Warm editorial overlay for legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/45 to-ink/75"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink/60 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-20 sm:px-8">
        <div className="max-w-3xl animate-fadeUp">
          <p className="mb-5 flex items-center gap-3 text-xs uppercase tracking-wide2 text-gold-soft">
            <PlaneMark className="h-3 w-auto" />
            {hero.eyebrow}
          </p>
          <h1 className="font-serif text-[2.75rem] font-medium leading-[1.05] text-ivory sm:text-6xl md:text-7xl">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/85 sm:text-xl">
            {hero.subheadline}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/65">
            {hero.supporting}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-sm tracking-wide2 text-ink shadow-card transition-all hover:bg-gold-soft"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {hero.primaryCta}
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/40 px-7 py-4 text-sm tracking-wide2 text-ivory transition-all hover:border-gold hover:text-gold"
            >
              {hero.secondaryCta}
            </a>
          </div>

          <p className="mt-8 text-xs uppercase tracking-wide2 text-ivory/55">
            {hero.trustLine}
          </p>
        </div>
      </div>
    </section>
  );
}
