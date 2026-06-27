import { brand, footer, nav } from "@/content/site";
import { whatsappLink } from "./whatsapp";
import { WhatsAppIcon, InstagramIcon } from "./icons";
import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Wordmark size="lg" align="start" className="text-ivory" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/55">
              {footer.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-5 py-3 text-xs tracking-wide2 text-ivory transition-all hover:border-gold hover:text-gold"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Us
              </a>
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${brand.name} on Instagram`}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-5 py-3 text-xs tracking-wide2 text-ivory transition-all hover:border-gold hover:text-gold"
              >
                <InstagramIcon className="h-4 w-4" />
                {brand.instagramHandle}
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="text-xs uppercase tracking-wide2 text-gold">Navigate</h4>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ivory/65 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-wide2 text-gold">Contact</h4>
            <ul className="mt-5 space-y-3 text-sm text-ivory/65">
              <li>
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold"
                >
                  <InstagramIcon className="h-4 w-4" />
                  {brand.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {brand.whatsappNumberDisplay}
                </a>
              </li>
              <li>
                <span className="text-ivory/45">{brand.domain}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-14 border-t border-ivory/10 pt-8 text-xs leading-relaxed text-ivory/40">
          {footer.disclaimer}
        </p>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-ivory/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {footer.legalLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-gold">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
