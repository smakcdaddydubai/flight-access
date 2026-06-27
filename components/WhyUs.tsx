import Image from "next/image";
import { why } from "@/content/site";
import { whatsappLink } from "./whatsapp";
import { WhatsAppIcon, PlaneMark } from "./icons";
import Reveal from "./Reveal";

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Image */}
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-card sm:aspect-[5/5]">
              <Image
                src={why.image}
                alt={why.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 hidden rounded-xl border border-gold/30 bg-cream/95 px-6 py-4 shadow-soft backdrop-blur sm:block">
              <p className="font-serif text-2xl text-charcoal">First & Business</p>
              <p className="text-xs uppercase tracking-wide2 text-gold">Worldwide Access</p>
            </div>
          </div>
        </Reveal>

        {/* Points */}
        <Reveal delay={120}>
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs uppercase tracking-wide2 text-gold">
              <PlaneMark className="h-3 w-auto" />
              Why Flight Access
            </p>
            <h2 className="font-serif text-3xl font-medium leading-tight text-charcoal sm:text-4xl md:text-[2.75rem]">
              {why.title}
            </h2>

            <ul className="mt-9 space-y-5">
              {why.points.map((point) => (
                <li key={point} className="flex items-start gap-4">
                  <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full border border-gold/40 text-gold">
                    <PlaneMark className="h-2.5 w-auto" />
                  </span>
                  <span className="text-base leading-relaxed text-charcoal/80">{point}</span>
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-sm tracking-wide2 text-ink transition-all hover:bg-gold-soft"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Request a Quote
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
