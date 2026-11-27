/**
 * Moving Mania — Merchandise Data & WhatsApp Ordering Configuration
 *
 * Centralized data repository for Moving Mania merchandise storefront.
 * To update products or change the WhatsApp ordering number, edit this file.
 */

export interface MerchandiseProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  badge?: string;
}

/**
 * ============================================================================
 * WHATSAPP CONFIGURATION
 * ============================================================================
 * Official Moving Mania WhatsApp Business Number used for orders.
 * Format: Country code followed by mobile number with NO '+', spaces, or dashes.
 * Example for India: "919876543210"
 *
 * >>> WHERE TO REPLACE WITH CLIENT'S OFFICIAL NUMBER <<<
 * Update the value of WHATSAPP_PHONE_NUMBER below:
 */
export const WHATSAPP_PHONE_NUMBER = "918100427407";

/**
 * Helper to build the official WhatsApp ordering link for a product.
 * Encodes the pre-filled message with the exact product name and price.
 */
export function getWhatsAppOrderUrl(productName: string, price: number): string {
  const formattedPrice = `₹${price.toLocaleString("en-IN")}`;
  const message = `Hello Moving Mania! I am interested in ordering:

Product: ${productName}
Price: ${formattedPrice}

Please share the ordering details.`;

  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * ============================================================================
 * SAMPLE MERCHANDISE PRODUCTS
 * ============================================================================
 * Temporary placeholder products for client review.
 * Easily add, remove, or modify products below.
 */
export const MERCHANDISE_PRODUCTS: MerchandiseProduct[] = [
  {
    id: "mm-prod-001",
    name: "Moving Mania Classic T-Shirt",
    slug: "moving-mania-classic-t-shirt",
    description: "Premium breathable 100% combed cotton t-shirt with signature Moving Mania wanderlust crest.",
    price: 499,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
    category: "Apparel",
    badge: "Bestseller",
  },
  {
    id: "mm-prod-002",
    name: "Travel Explorer Hoodie",
    slug: "travel-explorer-hoodie",
    description: "Cozy heavyweight brushed-fleece hoodie tailored to keep you warm on chilly mountain trails and evening campfires.",
    price: 1299,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
    category: "Apparel",
    badge: "Popular",
  },
  {
    id: "mm-prod-003",
    name: "Moving Mania Cap",
    slug: "moving-mania-cap",
    description: "Classic 6-panel adjustable cotton twill strapback cap designed for sunny summit treks and road trips.",
    price: 399,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
    category: "Accessories",
  },
  {
    id: "mm-prod-004",
    name: "Adventure Backpack",
    slug: "adventure-backpack",
    description: "Rugged water-resistant 30L travel daypack with ergonomic padded shoulder straps and multi-utility compartments.",
    price: 1499,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    category: "Gear",
    badge: "Essential",
  },
  {
    id: "mm-prod-005",
    name: "Moving Mania Travel Mug",
    slug: "moving-mania-travel-mug",
    description: "Double-walled vacuum-insulated stainless steel tumbler that keeps your chai piping hot for 8 hours on the move.",
    price: 599,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    category: "Drinkware",
  },
  {
    id: "mm-prod-006",
    name: "Explorer Tote Bag",
    slug: "explorer-tote-bag",
    description: "Heavy-duty reinforced organic canvas tote bag with reinforced handles, perfect for day outings and weekend markets.",
    price: 499,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
    category: "Accessories",
  },
  {
    id: "mm-prod-007",
    name: "Oversized Travel T-Shirt",
    slug: "oversized-travel-t-shirt",
    description: "Relaxed-fit drop-shoulder graphic tee engineered for long scenic drives, train journeys, and airport comfort.",
    price: 799,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
    category: "Apparel",
    badge: "Trending",
  },
  {
    id: "mm-prod-008",
    name: "Travel Essentials Kit",
    slug: "travel-essentials-kit",
    description: "Compact water-repellent organizer pouch packed with must-have travel utility gear and multi-pocket compartments.",
    price: 999,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    category: "Gear",
  },
];
