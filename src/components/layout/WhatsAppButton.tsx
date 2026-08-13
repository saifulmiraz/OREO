import { site } from "@/lib/data/site";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Renders only when a real number is configured — an inert chat button is
 * worse than none. Sits above the mobile bottom nav, out of thumb reach of
 * the cart button.
 */
export function WhatsAppButton() {
  if (!site.whatsapp) return null;

  const message = encodeURIComponent("Hi OREO — I have a question about food for my cat.");

  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-4 z-60 grid h-13 w-13 place-items-center rounded-full bg-care text-white shadow-lg shadow-ink/15 transition-transform duration-300 ease-(--ease-bowl) hover:scale-105 md:bottom-6 md:right-6"
      aria-label="Ask a question on WhatsApp"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
