import { productData } from "@/lib/product";

export function Footer() {
  return (
    <footer className="py-10 px-4 border-t border-border bg-muted/30 pb-24 md:pb-10">
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-bold text-gradient-purple text-lg mb-2">{productData.brand}</p>
        <p className="text-muted-foreground text-sm mb-1">{productData.type}</p>
        <p className="text-muted-foreground text-xs mb-4">
          {productData.contact_details.email} · {productData.contact_details.website}
        </p>
        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} {productData.brand}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
