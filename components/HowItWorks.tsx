import { howItWorks } from "@/content/site";
import { whatsappLink } from "./whatsapp";
import { WhatsAppIcon } from "./icons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading title={howItWorks.title} intro={howItWorks.intro} />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 90}>
              <div className="group h-full rounded-2xl border border-charcoal/10 bg-cream p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-card">
                <span className="font-serif text-5xl text-gold/30 transition-colors group-hover:text-gold/60">
                  {step.number}
                </span>
                <h3 className="mt-5 font-serif text-xl text-charcoal">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-4 text-sm tracking-wide2 text-cream transition-all hover:bg-gold hover:text-ink"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {howItWorks.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
