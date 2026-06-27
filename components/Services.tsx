import { services } from "@/content/site";
import { ServiceIcon } from "./icons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Services" title={services.title} intro={services.intro} />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-charcoal/10 bg-ivory p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-card">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                  <ServiceIcon name={item.icon} className="h-7 w-7" />
                </div>
                <h3 className="mt-6 font-serif text-xl text-charcoal">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
