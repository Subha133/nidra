import { motion } from "framer-motion";
import { getWhatsAppChatUrl, getCallUrl } from "@/lib/product";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-3">
      <motion.a
        href={getCallUrl()}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-float hover:scale-110 transition-transform"
        aria-label="Call us"
      >
        <span className="text-xl">📞</span>
      </motion.a>
      <motion.a
        href={getWhatsAppChatUrl()}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
        className="w-14 h-14 rounded-full bg-whatsapp flex items-center justify-center text-whatsapp-foreground shadow-float hover:scale-110 transition-transform"
        aria-label="WhatsApp"
      >
        <span className="text-xl">💬</span>
      </motion.a>
    </div>
  );
}
