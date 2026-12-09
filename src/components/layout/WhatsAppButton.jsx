import { IoLogoWhatsapp } from "react-icons/io";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <Button
      asChild
      variant="whatsapp"
      size="icon"
      className="whatsapp-float fixed right-5 bottom-5 z-40 size-14 rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#1ebe5d] [&_svg]:!size-8"
      title="Chat on WhatsApp"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <IoLogoWhatsapp className="!size-8" />
      </a>
    </Button>
  );
}
