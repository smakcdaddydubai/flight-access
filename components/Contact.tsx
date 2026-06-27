import { contact, brand } from "@/content/site";
import { whatsappLink } from "./whatsapp";
import { WhatsAppIcon, InstagramIcon } from "./icons";
import Divider from "./Divider";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-charcoal py-24 text-ivory sm:py-32">
      {/* subtle gold glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-serif text-3xl font-medium leading-tight sm:text-4xl md:text-5xl">
            {contact.title}
          </h2>
          <Divider className="my-7" />
          <p className="mx-auto max-w-xl text-base leading-relaxed text-ivory/70">
            {contact.text}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-8 py-5 text-sm tracking-wide2 text-ink shadow-card transition-all hover:bg-gold-soft sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {contact.cta}
            </a>
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-ivory/40 px-8 py-5 text-sm tracking-wide2 text-ivory transition-all hover:border-gold hover:text-gold sm:w-auto"
            >
              <InstagramIcon className="h-5 w-5" />
              Follow on Instagram
            </a>
          </div>

          <p className="mt-6 text-sm tracking-wide2 text-ivory/55">
            {brand.whatsappNumberDisplay}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
