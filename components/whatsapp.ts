import { brand } from "@/content/site";

/** Builds a wa.me link with the pre-filled, URL-encoded enquiry message. */
export function whatsappLink(message: string = brand.whatsappMessage): string {
  return `https://wa.me/${brand.whatsappNumberRaw}?text=${encodeURIComponent(
    message
  )}`;
}
