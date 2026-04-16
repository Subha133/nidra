import productData from "@/data/product.json";

const WHATSAPP_NUMBER = productData.contact_details.whatsapp;
const PHONE_NUMBER = productData.contact_details.phone;

export function getWhatsAppOrderUrl() {
  const message = `Hello, I want to order ${productData.product_name} (${productData.brand}).

MRP: ₹${productData.pricing.mrp_inr}/-
Offer Rate: ₹${productData.pricing.offer_inr}/-
Quantity: 1

Name:
Address:
Pincode:

Please confirm order.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppChatUrl() {
  const message = `Hi, I'd like to know more about ${productData.product_name} by ${productData.brand}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getCallUrl() {
  return `tel:${PHONE_NUMBER}`;
}

export { productData };
