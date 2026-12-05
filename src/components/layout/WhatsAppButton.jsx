import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/site";
export function WhatsAppButton() {
  return (
    <Button
      asChild
      variant="whatsapp"
      size="icon"
      className="whatsapp-float fixed right-5 bottom-5 z-40"
      title="Chat on WhatsApp"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="size-6" />
      </a>
    </Button>
  );
}
