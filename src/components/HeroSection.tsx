import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { productData, getWhatsAppOrderUrl, getWhatsAppChatUrl } from "@/lib/product";

export function HeroSection() {
  return (
    <section className="gradient-hero min-h-[90vh] flex items-center pt-20 pb-12 px-4 relative overflow-hidden">
      {/* Decorative blurs */}
      <div className="absolute top-20 right-0 w-72 h-72 rounded-full bg-purple-glow/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />

      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-8 items-center relative z-10">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center md:text-left order-2 md:order-1"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-primary-foreground/15 text-primary-foreground/90 backdrop-blur-sm mb-4 tracking-wide uppercase">
            {productData.type}
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-primary-foreground leading-tight tracking-tight mb-3">
            {productData.product_name}
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-2 font-medium">
            by {productData.brand}
          </p>
          <p className="text-base md:text-lg text-primary-foreground/70 mb-6 max-w-md mx-auto md:mx-0">
            {productData.description}
          </p>

          <div className="flex items-baseline gap-3 justify-center md:justify-start mb-8">
            <span className="text-4xl font-extrabold text-primary-foreground">
              ₹{productData.pricing.mrp_inr}
            </span>
            <span className="text-primary-foreground/60 text-sm">
              / {productData.packaging.quantity}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <Button variant="hero" size="xl" asChild>
              <a href={getWhatsAppOrderUrl()} target="_blank" rel="noopener noreferrer">
                🛒 Buy Now
              </a>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <a href={getWhatsAppChatUrl()} target="_blank" rel="noopener noreferrer">
                💬 Message Our Expert
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Product image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center order-1 md:order-2"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-primary-foreground/10 blur-2xl scale-90" />
            <img
              src={productData.images.product_image}
              alt={`${productData.product_name} by ${productData.brand}`}
              className="relative w-72 md:w-96 rounded-3xl shadow-float"
              loading="eager"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
