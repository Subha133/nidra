import { motion } from "framer-motion";
import { productData } from "@/lib/product";

export function IngredientsSection() {
  return (
    <section className="py-20 px-4" id="ingredients">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gradient-purple mb-3">
            Pure Herbal Ingredients
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Time-tested Ayurvedic herbs for natural wellness
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {productData.ingredients.map((ingredient, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card rounded-2xl p-5 text-center hover:shadow-card-hover transition-all duration-300 group hover:-translate-y-1"
            >
              <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300">
                {ingredient.icon}
              </span>
              <h3 className="font-bold text-foreground text-sm mb-1">{ingredient.name}</h3>
              <p className="text-muted-foreground text-xs">{ingredient.benefit}</p>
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
            src={productData.images.product_ingredients}
            alt="Ingredients detail"
            className="rounded-2xl shadow-card max-w-md w-full"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
