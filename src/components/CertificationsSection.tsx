import { motion } from "framer-motion";
import { productData } from "@/lib/product";

export function CertificationsSection() {
  return (
    <section className="py-20 px-4 gradient-section" id="certifications">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gradient-purple mb-3">
            Why Choose {productData.brand}?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Certified quality you can trust
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {productData.certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center hover:shadow-card-hover transition-all duration-300"
            >
              <span className="text-4xl block mb-3">{cert.icon}</span>
              <h3 className="font-bold text-foreground text-sm mb-1">{cert.name}</h3>
              <p className="text-muted-foreground text-xs">{cert.type}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <img
            src={productData.images.why_choose_our_product}
            alt="Why choose our product"
            className="rounded-2xl shadow-card max-w-md w-full"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
