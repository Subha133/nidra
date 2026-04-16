import { motion } from "framer-motion";
import { productData } from "@/lib/product";

export function DosageSection() {
  return (
    <section className="py-20 px-4" id="dosage">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gradient-purple mb-3">
            How to Take {productData.product_name}
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Simple 3-step routine for better sleep
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-4">
          {productData.dosage.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex-1 w-full"
            >
              <div className="glass-card rounded-2xl p-6 md:p-8 text-center relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full gradient-cta flex items-center justify-center text-primary-foreground font-bold text-sm shadow-button">
                  {step.step}
                </div>
                <span className="text-4xl block mb-3 mt-2">{step.icon}</span>
                <h3 className="font-bold text-foreground mb-1">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
              {i < productData.dosage.steps.length - 1 && (
                <div className="hidden md:flex justify-center my-0">
                  <span className="text-muted-foreground text-2xl rotate-0 md:rotate-0">→</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
