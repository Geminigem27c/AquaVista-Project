import { retailers } from './retailers.js';
import { calcTrustScore } from '../utils/trustScore.js';

const retailerMap = Object.fromEntries(retailers.map(r => [r.id, { ...r, trustScore: calcTrustScore(r) }]));

const raw = [
  // Electronics
  { id: 1, name: 'SoundWave Pro', category: 'Electronics', description: 'Wireless Headphones with ANC', price: 2999, originalPrice: 3999, rating: 4.6, reviewCount: 1200, stock: 3, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop&auto=format', retailerId: 'R1' },
  { id: 2, name: 'AquaFit Smartwatch', category: 'Electronics', description: 'Fitness Tracker & Health Monitor', price: 3499, originalPrice: 4999, rating: 4.4, reviewCount: 986, stock: 5, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&auto=format', retailerId: 'R4' },
  { id: 3, name: 'NovaBook X1', category: 'Electronics', description: 'i5 13th Gen / 16GB / 512GB SSD Laptop', price: 49999, originalPrice: 62499, rating: 4.7, reviewCount: 652, stock: 8, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop&auto=format', retailerId: 'R1' },
  { id: 4, name: 'Oceanic 5G', category: 'Electronics', description: '8GB / 128GB Flagship Smartphone', price: 18699, originalPrice: 21999, rating: 4.5, reviewCount: 1500, stock: 4, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop&auto=format', retailerId: 'R4' },
  { id: 5, name: 'Canon EOS 200D II', category: 'Electronics', description: '24.1MP DSLR Camera + Kit Lens', price: 36999, originalPrice: 42999, rating: 4.8, reviewCount: 921, stock: 6, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=300&fit=crop&auto=format', retailerId: 'R1' },
  { id: 6, name: 'AirBuds Lite', category: 'Electronics', description: 'True Wireless Earbuds 30hr Battery', price: 1499, originalPrice: 1999, rating: 4.2, reviewCount: 1100, stock: 4, image: 'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=300&h=300&fit=crop&auto=format', retailerId: 'R4' },
  { id: 7, name: 'UltraTab Pro', category: 'Electronics', description: '10.5" AMOLED Tablet 8GB RAM', price: 22999, originalPrice: 27999, rating: 4.3, reviewCount: 438, stock: 12, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=300&fit=crop&auto=format', retailerId: 'R4' },
  { id: 8, name: 'PixelCam 4K', category: 'Electronics', description: 'Action Camera 4K60fps Waterproof', price: 8999, originalPrice: 11999, rating: 4.1, reviewCount: 267, stock: 9, image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300&h=300&fit=crop&auto=format', retailerId: 'R3' },
  { id: 9, name: 'BassCore Speaker', category: 'Electronics', description: '360° Surround Portable Speaker', price: 4499, originalPrice: 5499, rating: 4.5, reviewCount: 782, stock: 0, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop&auto=format', retailerId: 'R1' },
  { id: 10, name: 'MechKey RGB', category: 'Electronics', description: 'Mechanical Keyboard TKL Layout', price: 3299, originalPrice: 3999, rating: 4.6, reviewCount: 534, stock: 20, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop&auto=format', retailerId: 'R4' },

  // Apparel
  { id: 11, name: 'OceanBreeze Shirt', category: 'Apparel', description: "Men's Premium Linen Casual Shirt", price: 1299, originalPrice: 1799, rating: 4.3, reviewCount: 412, stock: 30, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=300&fit=crop&auto=format', retailerId: 'R2' },
  { id: 12, name: 'AquaFleece Jacket', category: 'Apparel', description: "Women's Waterproof Windbreaker", price: 2499, originalPrice: 3499, rating: 4.5, reviewCount: 328, stock: 7, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&h=300&fit=crop&auto=format', retailerId: 'R2' },
  { id: 13, name: 'UrbanDenim Slim', category: 'Apparel', description: 'Slim Fit Stretchable Jeans', price: 1799, originalPrice: 2499, rating: 4.1, reviewCount: 567, stock: 45, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop&auto=format', retailerId: 'R5' },
  { id: 14, name: 'CoralDress Flowy', category: 'Apparel', description: "Women's Maxi Summer Dress", price: 1599, originalPrice: 2199, rating: 4.4, reviewCount: 291, stock: 2, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=300&fit=crop&auto=format', retailerId: 'R2' },

  // Footwear
  { id: 15, name: 'Streamline Runners', category: 'Footwear', description: "Men's Lightweight Running Shoes", price: 2599, originalPrice: 3999, rating: 4.3, reviewCount: 743, stock: 2, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop&auto=format', retailerId: 'R5' },
  { id: 16, name: 'WaveWalker Boots', category: 'Footwear', description: 'Chelsea Ankle Boots Leather', price: 3299, originalPrice: 4299, rating: 4.6, reviewCount: 382, stock: 11, image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=300&h=300&fit=crop&auto=format', retailerId: 'R2' },
  { id: 17, name: 'CoastalSlip Sandals', category: 'Footwear', description: 'Comfortable Cork Footbed Sandals', price: 899, originalPrice: 1299, rating: 4.0, reviewCount: 189, stock: 22, image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=300&h=300&fit=crop&auto=format', retailerId: 'R3' },
  { id: 18, name: 'SportFlex Trainer', category: 'Footwear', description: 'Cross-Training Gym Shoes', price: 2199, originalPrice: 2999, rating: 4.4, reviewCount: 514, stock: 3, image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=300&h=300&fit=crop&auto=format', retailerId: 'R5' },

  // Home & Kitchen
  { id: 19, name: 'AquaBlend Pro', category: 'Home & Kitchen', description: 'High-Speed Blender 1200W', price: 4999, originalPrice: 6499, rating: 4.7, reviewCount: 632, stock: 14, image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=300&h=300&fit=crop&auto=format', retailerId: 'R6' },
  { id: 20, name: 'Voyager Backpack', category: 'Home & Kitchen', description: '30L Water Resistant Travel Pack', price: 1799, originalPrice: 1999, rating: 4.6, reviewCount: 512, stock: 18, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&auto=format', retailerId: 'R6' },
  { id: 21, name: 'InstaCook Air Fryer', category: 'Home & Kitchen', description: '5.5L Digital Air Fryer Oven', price: 5499, originalPrice: 7999, rating: 4.5, reviewCount: 891, stock: 6, image: 'https://images.unsplash.com/photo-1648550997788-b1fb22e9c9c0?w=300&h=300&fit=crop&auto=format', retailerId: 'R6' },
  { id: 22, name: 'PureBreeze Purifier', category: 'Home & Kitchen', description: 'HEPA Air Purifier 400 sq.ft', price: 8999, originalPrice: 11999, rating: 4.4, reviewCount: 347, stock: 9, image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&h=300&fit=crop&auto=format', retailerId: 'R6' },
  { id: 23, name: 'CeraSet Cookware', category: 'Home & Kitchen', description: '5-Piece Non-Stick Ceramic Set', price: 3299, originalPrice: 4499, rating: 4.6, reviewCount: 723, stock: 0, image: 'https://images.unsplash.com/photo-1584990347449-39e8cdb76e66?w=300&h=300&fit=crop&auto=format', retailerId: 'R6' },

  // Beauty
  { id: 24, name: 'GlowSerum X', category: 'Beauty', description: 'Vitamin C Brightening Face Serum', price: 899, originalPrice: 1299, rating: 4.5, reviewCount: 1102, stock: 37, image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=300&h=300&fit=crop&auto=format', retailerId: 'R7' },
  { id: 25, name: 'DermaPro SPF 50', category: 'Beauty', description: 'Lightweight Sunscreen PA++++', price: 649, originalPrice: 899, rating: 4.3, reviewCount: 876, stock: 50, image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop&auto=format', retailerId: 'R7' },
  { id: 26, name: 'HydraBliss Moisturizer', category: 'Beauty', description: '72hr Hydration Barrier Cream', price: 1199, originalPrice: 1699, rating: 4.6, reviewCount: 643, stock: 1, image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=300&h=300&fit=crop&auto=format', retailerId: 'R7' },
  { id: 27, name: 'LashLux Mascara', category: 'Beauty', description: 'Volumizing & Lengthening Mascara', price: 499, originalPrice: 699, rating: 4.1, reviewCount: 391, stock: 28, image: 'https://images.unsplash.com/photo-1631214524020-3c69de00f5e7?w=300&h=300&fit=crop&auto=format', retailerId: 'R8' },
  { id: 28, name: 'AromaTherapy Kit', category: 'Beauty', description: '10 Essential Oils Diffuser Set', price: 1599, originalPrice: 1999, rating: 4.4, reviewCount: 258, stock: 15, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=300&h=300&fit=crop&auto=format', retailerId: 'R7' },
];

// Enrich: compute discount, trust, and retailers selling same product
export const MASTER_PRODUCTS = raw.map(p => {
  const retailer = retailerMap[p.retailerId];
  const discountPercentage = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  return {
    ...p,
    discountPercentage,
    retailerTrustScore: retailer.trustScore,
    retailer,
  };
});

// Map: productName → all retailers selling it (for comparison)
// We simulate multi-retailer by allowing some products to appear in alternate listing
export const ALTERNATE_SELLERS = {
  3: [
    { ...retailerMap['R4'], price: 48999, originalPrice: 62499 },
    { ...retailerMap['R3'], price: 50499, originalPrice: 62499 },
  ],
  4: [
    { ...retailerMap['R3'], price: 19299, originalPrice: 21999 },
  ],
  9: [
    { ...retailerMap['R3'], price: 4199, originalPrice: 5499 },
  ],
};

export { retailerMap };
