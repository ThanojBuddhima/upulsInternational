import { contactDetails, whatsappMessage } from "@/content/site";

export function WhatsAppButton() {
  const number = contactDetails.whatsapp.replace(/\D/g, "");
  if (!number) return null;

  const href = `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <a
      href={href}
      className="fixed bottom-5 left-5 z-40 bg-[#00001a] px-4 py-3 text-[11px] tracking-[0.16em] text-cream uppercase transition-colors duration-300 hover:bg-gold hover:text-ink"
    >
      WhatsApp
    </a>
  );
}
