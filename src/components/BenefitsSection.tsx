import { motion } from "framer-motion";
import { productData } from "@/lib/product";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function BenefitsSection() {
  return (
    <section className="py-20 px-4 gradient-section" id="benefits">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gradient-purple mb-3">
            Why You'll Love {productData.product_name}
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Natural Ayurvedic formula designed to bring balance to your mind
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
        >
          {productData.indications.map((indication, i) => (
            <motion.div
              key={i}
              variants={item}
              className="glass-card rounded-2xl p-5 md:p-6 text-center hover:shadow-card-hover transition-shadow duration-300 group"
            >
              <span className="text-3xl md:text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300">
                {indication.icon}
              </span>
              <h3 className="font-bold text-foreground mb-1 text-sm md:text-base">
                {indication.title}
              </h3>
              <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
                {indication.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
