import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { productData, getWhatsAppOrderUrl, getWhatsAppChatUrl, getCallUrl } from "@/lib/product";
import logoPng from "@/assets/logo-RyT8xPCe.png";

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50"
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="/" aria-label={productData.brand}>
          <img src={logoPng} alt={`${productData.brand} logo`} className="h-10 w-auto object-contain" />
        </a>
        <div className="flex items-center gap-2">
          <Button variant="whatsapp" size="sm" asChild className="hidden sm:inline-flex">
            <a href={getWhatsAppChatUrl()} target="_blank" rel="noopener noreferrer">
              💬 Message Expert
            </a>
          </Button>
          <Button variant="default" size="sm" asChild>
            <a href={getCallUrl()}>
              📞 Call Now
            </a>
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}
