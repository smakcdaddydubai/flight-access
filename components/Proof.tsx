import Image from "next/image";
import { proof } from "@/content/site";
import { PlaneMark } from "./icons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Proof() {
  return (
    <section id="proof" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Proof" title={proof.title} intro={proof.text} />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {proof.items.map((item, i) => (
            <Reveal key={item.title + i} delay={(i % 4) * 80}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-charcoal/10 bg-ivory shadow-soft">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className={`transition-transform duration-700 group-hover:scale-[1.03] ${
                    item.poster ? "object-cover object-center" : "object-cover object-top"
                  }`}
                />

                {/* Plain photos get a gold caption; finished posters are shown as-is */}
                {!item.poster && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-ink/30" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="flex items-center gap-2 font-serif text-lg text-ivory">
                        <PlaneMark className="h-3 w-auto text-gold-soft" />
                        {item.title}
                      </p>
                      {item.subtitle && (
                        <p className="mt-0.5 text-[11px] uppercase tracking-wide2 text-gold-soft">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-xl text-center text-xs italic leading-relaxed text-charcoal/50">
          {proof.disclaimer}
        </p>
      </div>
    </section>
  );
}
