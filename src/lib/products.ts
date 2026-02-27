export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  sizes: string[];
  colors: string[];
  badge?: string;
  rating: number;
  reviews: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export const categories: Category[] = [
  { id: "sherwanis", name: "Sherwanis", icon: "👑", image: "/images/products/sherwani-pair.png" },
  { id: "suits", name: "Suits & Blazers", icon: "🤵", image: "/images/products/charcoal-suit.jpg" },
  { id: "kurta", name: "Kurta Sets", icon: "🪔", image: "/images/products/maroon-kurta-set.jpg" },
  { id: "casual", name: "Casual Wear", icon: "👕", image: "/images/products/casual-green-shirt.png" },
  { id: "formal", name: "Formal Shirts", icon: "👔", image: "/images/products/sky-blue-shirt.jpg" },
  { id: "accessories", name: "Accessories", icon: "⌚", image: "/images/products/luxury-watch.jpg" },
];

const allProducts: Product[] = [
  // Sherwanis (10) - all unique images
  { id: "sh1", name: "Royal Ivory Sherwani", price: 24999, originalPrice: 34999, image: "/images/products/sherwani-pair.png", category: "sherwanis", sizes: ["S","M","L","XL"], colors: ["Ivory","Black"], badge: "Bestseller", rating: 4.8, reviews: 124 },
  { id: "sh2", name: "Midnight Gold Bandhgala", price: 18999, originalPrice: 25999, image: "/images/products/mithera-bandhgala.png", category: "sherwanis", sizes: ["M","L","XL","XXL"], colors: ["Black"], badge: "New", rating: 4.9, reviews: 87 },
  { id: "sh3", name: "Maharaja Embroidered Set", price: 32999, image: "/images/products/gold-embroidered-shirt-black.png", category: "sherwanis", sizes: ["S","M","L"], colors: ["Black","Navy"], rating: 4.7, reviews: 56 },
  { id: "sh4", name: "Regal Cream Achkan", price: 21999, originalPrice: 28999, image: "/images/products/cream-achkan.jpg", category: "sherwanis", sizes: ["M","L","XL"], colors: ["Cream"], rating: 4.6, reviews: 43 },
  { id: "sh5", name: "Pearl White Sherwani", price: 27999, image: "/images/products/pearl-white-sherwani.jpg", category: "sherwanis", sizes: ["S","M","L","XL"], colors: ["White"], badge: "Premium", rating: 4.9, reviews: 98 },
  { id: "sh6", name: "Zardozi Work Sherwani", price: 35999, originalPrice: 45999, image: "/images/products/maroon-velvet-sherwani.jpg", category: "sherwanis", sizes: ["M","L","XL"], colors: ["Black","Maroon"], rating: 4.8, reviews: 67 },
  { id: "sh7", name: "Royal Blue Silk Sherwani", price: 29999, image: "/images/products/royal-blue-sherwani.jpg", category: "sherwanis", sizes: ["S","M","L"], colors: ["Royal Blue"], rating: 4.5, reviews: 34 },
  { id: "sh8", name: "Silk Thread Achkan", price: 19999, originalPrice: 26999, image: "/images/products/camaca-blazer.png", category: "sherwanis", sizes: ["M","L","XL","XXL"], colors: ["Beige"], rating: 4.7, reviews: 51 },
  { id: "sh9", name: "Chanderi Brocade Sherwani", price: 38999, image: "/images/products/onyx-embroidered-kurta.jpg", category: "sherwanis", sizes: ["S","M","L"], colors: ["Gold","Black"], badge: "Limited", rating: 4.9, reviews: 112 },
  { id: "sh10", name: "Indo-Western Fusion Set", price: 16999, originalPrice: 22999, image: "/images/products/grey-pathani.jpg", category: "sherwanis", sizes: ["M","L","XL"], colors: ["Charcoal"], rating: 4.4, reviews: 29 },

  // Suits & Blazers (10) - all unique images
  { id: "su1", name: "Navy Prestige Suit", price: 15999, originalPrice: 22999, image: "/images/products/navy-formal-suit.jpg", category: "suits", sizes: ["38","40","42","44"], colors: ["Navy"], badge: "Bestseller", rating: 4.7, reviews: 89 },
  { id: "su2", name: "Lion Embroidered Blazer", price: 28999, image: "/images/products/lion-blazer.png", category: "suits", sizes: ["38","40","42"], colors: ["Black"], badge: "Exclusive", rating: 4.9, reviews: 156 },
  { id: "su3", name: "Sahara Linen Blazer", price: 8999, originalPrice: 12999, image: "/images/products/beige-linen-blazer.jpg", category: "suits", sizes: ["38","40","42","44"], colors: ["Beige","Sand"], rating: 4.5, reviews: 72 },
  { id: "su4", name: "Heritage Double-Breasted", price: 19999, image: "/images/products/camaca-blazer.png", category: "suits", sizes: ["40","42","44"], colors: ["Cream","Tan"], badge: "New", rating: 4.8, reviews: 45 },
  { id: "su5", name: "Charcoal Slim Fit Suit", price: 13999, originalPrice: 18999, image: "/images/products/charcoal-suit.jpg", category: "suits", sizes: ["38","40","42","44"], colors: ["Charcoal"], rating: 4.6, reviews: 63 },
  { id: "su6", name: "Midnight Velvet Blazer", price: 16999, image: "/images/products/midnight-velvet-blazer.jpg", category: "suits", sizes: ["38","40","42"], colors: ["Black","Burgundy"], rating: 4.7, reviews: 41 },
  { id: "su7", name: "Summer Khaki Blazer", price: 7999, originalPrice: 11999, image: "/images/products/summer-khaki-blazer.jpg", category: "suits", sizes: ["38","40","42","44"], colors: ["Khaki"], rating: 4.3, reviews: 38 },
  { id: "su8", name: "Pinstripe Executive Suit", price: 21999, image: "/images/products/pinstripe-suit.jpg", category: "suits", sizes: ["40","42","44"], colors: ["Grey"], badge: "Premium", rating: 4.8, reviews: 92 },
  { id: "su9", name: "Wine Ceremony Blazer", price: 17999, originalPrice: 24999, image: "/images/products/wine-blazer.jpg", category: "suits", sizes: ["38","40","42"], colors: ["Wine"], rating: 4.6, reviews: 55 },
  { id: "su10", name: "Classic Black Tuxedo", price: 25999, image: "/images/products/black-tuxedo.jpg", category: "suits", sizes: ["38","40","42","44"], colors: ["Black"], badge: "Hot", rating: 4.9, reviews: 134 },

  // Kurta Sets (10) - all unique images
  { id: "ku1", name: "Royal Maroon Kurta Set", price: 4999, originalPrice: 7999, image: "/images/products/maroon-kurta-set.jpg", category: "kurta", sizes: ["S","M","L","XL"], colors: ["Maroon"], badge: "Bestseller", rating: 4.7, reviews: 203 },
  { id: "ku2", name: "Gold Thread Silk Kurta", price: 8999, image: "/images/products/gold-embroidered-shirt-white.png", category: "kurta", sizes: ["M","L","XL"], colors: ["White","Cream"], badge: "New", rating: 4.8, reviews: 67 },
  { id: "ku3", name: "Midnight Chanderi Kurta", price: 6999, originalPrice: 9999, image: "/images/products/gold-embroidered-shirt-black.png", category: "kurta", sizes: ["S","M","L","XL"], colors: ["Black"], rating: 4.6, reviews: 89 },
  { id: "ku4", name: "Saffron Cotton Kurta", price: 3499, image: "/images/products/saffron-kurta.jpg", category: "kurta", sizes: ["M","L","XL","XXL"], colors: ["Saffron"], rating: 4.4, reviews: 145 },
  { id: "ku5", name: "Navy Lucknowi Kurta", price: 5999, originalPrice: 8499, image: "/images/products/navy-lucknowi-kurta.jpg", category: "kurta", sizes: ["S","M","L"], colors: ["Navy"], rating: 4.7, reviews: 78 },
  { id: "ku6", name: "Pistachio Silk Kurta", price: 7499, image: "/images/products/pistachio-kurta.jpg", category: "kurta", sizes: ["M","L","XL"], colors: ["Green"], badge: "Trending", rating: 4.5, reviews: 52 },
  { id: "ku7", name: "Onyx Embroidered Kurta", price: 9499, originalPrice: 13999, image: "/images/products/onyx-embroidered-kurta.jpg", category: "kurta", sizes: ["S","M","L","XL"], colors: ["Black"], rating: 4.8, reviews: 96 },
  { id: "ku8", name: "Pearl Jacquard Kurta", price: 5499, image: "/images/products/pearl-jacquard-kurta.jpg", category: "kurta", sizes: ["M","L","XL"], colors: ["Off-White"], rating: 4.3, reviews: 41 },
  { id: "ku9", name: "Wine Banarasi Kurta", price: 11999, image: "/images/products/wine-banarasi-kurta.jpg", category: "kurta", sizes: ["S","M","L"], colors: ["Wine"], badge: "Premium", rating: 4.9, reviews: 88 },
  { id: "ku10", name: "Steel Grey Pathani Suit", price: 4299, originalPrice: 6499, image: "/images/products/grey-pathani.jpg", category: "kurta", sizes: ["M","L","XL","XXL"], colors: ["Grey"], rating: 4.5, reviews: 63 },

  // Casual Wear (10) - all unique images
  { id: "ca1", name: "Sage Linen Shirt", price: 2499, originalPrice: 3999, image: "/images/products/casual-green-shirt.png", category: "casual", sizes: ["S","M","L","XL"], colors: ["Sage"], badge: "Bestseller", rating: 4.6, reviews: 312 },
  { id: "ca2", name: "Pure White Co-ord Set", price: 3999, image: "/images/products/casual-white-set.png", category: "casual", sizes: ["M","L","XL"], colors: ["White"], badge: "New", rating: 4.7, reviews: 178 },
  { id: "ca3", name: "Rose Stripe Casual Shirt", price: 2199, originalPrice: 3299, image: "/images/products/striped-casual-shirt.png", category: "casual", sizes: ["S","M","L","XL"], colors: ["Rose"], rating: 4.4, reviews: 95 },
  { id: "ca4", name: "Olive Bomber Jacket", price: 5999, image: "/images/products/olive-bomber-jacket.jpg", category: "casual", sizes: ["M","L","XL"], colors: ["Olive"], rating: 4.8, reviews: 67 },
  { id: "ca5", name: "Slate Grey Overcoat", price: 8999, originalPrice: 12999, image: "/images/products/grey-wool-overcoat.jpg", category: "casual", sizes: ["M","L","XL","XXL"], colors: ["Grey"], badge: "Winter", rating: 4.7, reviews: 45 },
  { id: "ca6", name: "Ocean Blue Polo", price: 1799, image: "/images/products/ocean-blue-polo.jpg", category: "casual", sizes: ["S","M","L","XL"], colors: ["Blue"], rating: 4.3, reviews: 201 },
  { id: "ca7", name: "Charcoal Henley Tee", price: 1499, originalPrice: 2299, image: "/images/products/charcoal-henley.jpg", category: "casual", sizes: ["S","M","L","XL"], colors: ["Charcoal"], rating: 4.5, reviews: 156 },
  { id: "ca8", name: "Rust Corduroy Jacket", price: 6499, image: "/images/products/rust-corduroy-jacket.jpg", category: "casual", sizes: ["M","L","XL"], colors: ["Rust"], badge: "Trending", rating: 4.6, reviews: 38 },
  { id: "ca9", name: "Navy Chino Trousers", price: 2999, originalPrice: 4499, image: "/images/products/navy-chinos.jpg", category: "casual", sizes: ["30","32","34","36"], colors: ["Navy"], rating: 4.4, reviews: 127 },
  { id: "ca10", name: "Cream Linen Pants", price: 2799, image: "/images/products/cream-linen-pants.jpg", category: "casual", sizes: ["30","32","34","36"], colors: ["Cream"], rating: 4.5, reviews: 84 },

  // Formal Shirts (10) - all unique images
  { id: "fo1", name: "Gold Embroidered White", price: 5999, originalPrice: 8999, image: "/images/products/gold-embroidered-shirt-white.png", category: "formal", sizes: ["S","M","L","XL"], colors: ["White"], badge: "Bestseller", rating: 4.8, reviews: 189 },
  { id: "fo2", name: "Black Gold Baroque Shirt", price: 6999, image: "/images/products/gold-embroidered-shirt-black.png", category: "formal", sizes: ["M","L","XL"], colors: ["Black"], badge: "Premium", rating: 4.9, reviews: 134 },
  { id: "fo3", name: "Classic Oxford White", price: 2499, originalPrice: 3999, image: "/images/products/classic-oxford-white.jpg", category: "formal", sizes: ["S","M","L","XL","XXL"], colors: ["White"], rating: 4.5, reviews: 267 },
  { id: "fo4", name: "Sky Blue Slim Fit", price: 2799, image: "/images/products/sky-blue-shirt.jpg", category: "formal", sizes: ["S","M","L","XL"], colors: ["Sky Blue"], rating: 4.4, reviews: 198 },
  { id: "fo5", name: "Midnight Satin Shirt", price: 4999, originalPrice: 7499, image: "/images/products/midnight-satin-shirt.jpg", category: "formal", sizes: ["M","L","XL"], colors: ["Black"], rating: 4.7, reviews: 76 },
  { id: "fo6", name: "Ivory French Cuff", price: 3499, image: "/images/products/ivory-french-cuff.jpg", category: "formal", sizes: ["S","M","L","XL"], colors: ["Ivory"], badge: "New", rating: 4.6, reviews: 54 },
  { id: "fo7", name: "Burgundy Dress Shirt", price: 3299, originalPrice: 4999, image: "/images/products/burgundy-shirt.jpg", category: "formal", sizes: ["M","L","XL"], colors: ["Burgundy"], rating: 4.5, reviews: 43 },
  { id: "fo8", name: "Sage Mandarin Collar", price: 3799, image: "/images/products/sage-mandarin-shirt.jpg", category: "formal", sizes: ["S","M","L","XL"], colors: ["Sage"], rating: 4.4, reviews: 61 },
  { id: "fo9", name: "Pearl Button-Down", price: 2999, image: "/images/products/pearl-button-down.jpg", category: "formal", sizes: ["M","L","XL","XXL"], colors: ["Pearl"], rating: 4.3, reviews: 87 },
  { id: "fo10", name: "Slate Grey Poplin", price: 2699, originalPrice: 3999, image: "/images/products/slate-grey-poplin.jpg", category: "formal", sizes: ["S","M","L","XL"], colors: ["Grey"], rating: 4.5, reviews: 72 },

  // Accessories (10) - all unique images
  { id: "ac1", name: "Embroidered Velvet Loafers", price: 7999, originalPrice: 11999, image: "/images/products/embroidered-loafers.png", category: "accessories", sizes: ["7","8","9","10","11"], colors: ["Black"], badge: "Bestseller", rating: 4.8, reviews: 234 },
  { id: "ac2", name: "Heritage Gold Watch", price: 12999, image: "/images/products/luxury-watch.jpg", category: "accessories", sizes: ["One Size"], colors: ["Gold"], badge: "Premium", rating: 4.9, reviews: 167 },
  { id: "ac3", name: "Oxford Derby Shoes", price: 6999, originalPrice: 9999, image: "/images/products/black-oxford-shoes.jpg", category: "accessories", sizes: ["7","8","9","10","11"], colors: ["Black"], rating: 4.7, reviews: 145 },
  { id: "ac4", name: "Floral Silk Tie Set", price: 2499, image: "/images/products/silk-tie-set.jpg", category: "accessories", sizes: ["One Size"], colors: ["Navy Floral"], badge: "New", rating: 4.6, reviews: 89 },
  { id: "ac5", name: "Brown Leather Belt", price: 1999, originalPrice: 2999, image: "/images/products/brown-leather-belt.jpg", category: "accessories", sizes: ["30","32","34","36","38"], colors: ["Brown"], rating: 4.5, reviews: 178 },
  { id: "ac6", name: "Silver Cufflinks Set", price: 3499, image: "/images/products/silver-cufflinks.jpg", category: "accessories", sizes: ["One Size"], colors: ["Silver"], rating: 4.7, reviews: 56 },
  { id: "ac7", name: "Tan Brogue Boots", price: 8999, image: "/images/products/tan-brogue-boots.jpg", category: "accessories", sizes: ["7","8","9","10"], colors: ["Tan"], badge: "Trending", rating: 4.6, reviews: 43 },
  { id: "ac8", name: "Paisley Pocket Square", price: 999, originalPrice: 1499, image: "/images/products/paisley-pocket-square.jpg", category: "accessories", sizes: ["One Size"], colors: ["Burgundy"], rating: 4.4, reviews: 201 },
  { id: "ac9", name: "Black Aviator Sunglasses", price: 4999, image: "/images/products/black-aviator-sunglasses.jpg", category: "accessories", sizes: ["One Size"], colors: ["Black"], rating: 4.5, reviews: 127 },
  { id: "ac10", name: "Suede Monk Strap Shoes", price: 9999, originalPrice: 13999, image: "/images/products/navy-monk-strap.jpg", category: "accessories", sizes: ["7","8","9","10","11"], colors: ["Navy"], badge: "Limited", rating: 4.8, reviews: 78 },
];

export const getProducts = () => allProducts;
export const getProductById = (id: string) => allProducts.find(p => p.id === id);
export const getProductsByCategory = (cat: string) => allProducts.filter(p => p.category === cat);
export const getFlashSaleProducts = () => allProducts.filter(p => p.originalPrice).slice(0, 6);
export const getFeaturedProducts = () => allProducts.filter(p => p.badge).slice(0, 8);
export const getNewArrivals = () => allProducts.filter(p => p.badge === "New");
export const getTrendingProducts = () => allProducts.filter(p => p.badge === "Trending" || p.badge === "Hot" || p.badge === "Bestseller").slice(0, 8);
