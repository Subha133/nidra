import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { productData, getWhatsAppOrderUrl } from "@/lib/product";

export function CTASection() {
  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto gradient-hero rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-purple-glow/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-primary/20 blur-3xl" />

        <div className="relative z-10">
          <span className="text-5xl block mb-4">🌙</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary-foreground mb-3">
            Sleep Better Naturally
          </h2>
          <p className="text-primary-foreground/70 max-w-md mx-auto mb-2">
            Experience the ancient wisdom of Ayurveda with {productData.product_name}
          </p>
          <p className="text-2xl font-bold text-primary-foreground mb-8">
            Offer Rate: Rs.{productData.pricing.offer_inr}/-{" "}
            <span className="text-primary-foreground/70 line-through text-xl md:text-2xl">
              MRP Rs.{productData.pricing.mrp_inr}/-
            </span>
          </p>
          <Button variant="hero" size="xl" asChild>
            <a href={getWhatsAppOrderUrl()} target="_blank" rel="noopener noreferrer">
              🛒 Buy Now on WhatsApp
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
