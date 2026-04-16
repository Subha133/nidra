import { Button } from "@/components/ui/button";
import { getWhatsAppOrderUrl, productData } from "@/lib/product";

export function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden glass-card border-t border-border/50 px-4 py-3 flex items-center justify-between">
      <div>
        <p className="font-bold text-foreground text-sm">{productData.product_name}</p>
        <p className="text-primary font-extrabold">Rs.{productData.pricing.offer_inr}/-</p>
      </div>
      <Button variant="hero" size="lg" asChild>
        <a href={getWhatsAppOrderUrl()} target="_blank" rel="noopener noreferrer">
          🛒 Buy Now
        </a>
      </Button>
    </div>
  );
}
