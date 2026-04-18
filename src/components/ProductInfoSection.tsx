import { motion } from "framer-motion";
import { productData } from "@/lib/product";

export function ProductInfoSection() {
  const info = [
    {
      label: "Manufactured in & Marketed By",
      value:
        "SUCCESS EAGLE GLOBAL MARKETING PVT. LTD.\n\nRanaghat, West Bengal - 741201\n\nLicense: 22826128000019",
    },
    { label: "Batch Number", value: productData.batch_details.batch_number },
    // { label: "Mfg. Date", value: productData.batch_details.manufacturing_date },
    // { label: "Expiry Date", value: productData.batch_details.expiry_date },
    { label: "Package", value: productData.packaging.quantity },
  ];

  return (
    <section className="py-20 px-4 gradient-section" id="product-info">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gradient-purple mb-3">
            Product Information
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl overflow-hidden"
        >
          <div className="divide-y divide-border">
            {info.map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row px-6 py-4">
                <span className="font-semibold text-foreground text-sm sm:w-48 shrink-0 mb-1 sm:mb-0">
                  {item.label}
                </span>
                <span className="text-muted-foreground text-sm whitespace-pre-line">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Warnings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass-card rounded-2xl p-6"
        >
          <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
            ⚠️ Important Warnings
          </h3>
          <ul className="space-y-2">
            {productData.warnings.map((warning, i) => (
              <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                <span className="text-destructive mt-0.5">•</span>
                {warning}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
