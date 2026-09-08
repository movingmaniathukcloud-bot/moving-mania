import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919876543210?text=Hi%20Moving%20Mania!%20I%20would%20like%20to%20know%20more%20about%20upcoming%20trips."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Moving Mania travel expert on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex size-12 sm:size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
    >
      <MessageCircle className="size-6 sm:size-7 fill-white text-[#25D366]" />
      <span className="sr-only">Chat on WhatsApp</span>
    </a>
  );
}
