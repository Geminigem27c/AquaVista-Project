export function filterProducts(products, filters, searchQuery) {
  const {
    categories,
    priceMin,
    priceMax,
    minRating,
    minDiscount,
    availability,
    minTrust,
  } = filters;

  let result = [...products];

  // --- Natural language / keyword search ---
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();

    // NL parsing hints
    const priceMatch = q.match(/under\s*[₹rs.]?\s*(\d[\d,]*)/i);
    const ratingMatch = q.match(/(\d+)\+?\s*(?:star|stars|rating)/i);

    let nlMaxPrice = null;
    let nlMinRating = null;
    let nlCategory = null;

    if (priceMatch) nlMaxPrice = parseInt(priceMatch[1].replace(/,/g, ''));
    if (ratingMatch) nlMinRating = parseFloat(ratingMatch[1]);

    const catKeywords = {
      electronics: 'Electronics',
      electronic: 'Electronics',
      apparel: 'Apparel',
      clothing: 'Apparel',
      footwear: 'Footwear',
      shoes: 'Footwear',
      shoe: 'Footwear',
      home: 'Home & Kitchen',
      kitchen: 'Home & Kitchen',
      beauty: 'Beauty',
      skincare: 'Beauty',
      cosmetic: 'Beauty',
    };
    for (const [kw, cat] of Object.entries(catKeywords)) {
      if (q.includes(kw)) { nlCategory = cat; break; }
    }

    // If NL markers found, apply NL filters directly (don't require text match)
    const hasNL = nlMaxPrice || nlMinRating || nlCategory;

    result = result.filter(p => {
      const text = `${p.name} ${p.description} ${p.category}`.toLowerCase();
      // Check simple keyword match (split words for partial matching)
      const words = q.split(/\s+/).filter(w => w.length > 2 && !['and', 'with', 'for', 'the', 'under', 'above', 'rating', 'star', 'stars'].includes(w));
      const wordMatch = words.length > 0 && words.some(w => text.includes(w));
      const exactMatch = text.includes(q);
      if (hasNL) {
        // For NL queries, match by category or just include all then apply NL filters below
        return (!nlCategory || p.category === nlCategory) &&
               (!nlMinRating || p.rating >= nlMinRating) &&
               (!nlMaxPrice || p.price <= nlMaxPrice);
      }
      return exactMatch || wordMatch;
    });
  }

  // --- Category filter ---
  if (categories && categories.length > 0) {
    result = result.filter(p => categories.includes(p.category));
  }

  // --- Price range ---
  if (priceMin != null && priceMin > 0) result = result.filter(p => p.price >= priceMin);
  if (priceMax != null && priceMax < 100000) result = result.filter(p => p.price <= priceMax);

  // --- Minimum rating ---
  if (minRating != null && minRating > 0) {
    result = result.filter(p => p.rating >= minRating);
  }

  // --- Discount ---
  if (minDiscount != null && minDiscount > 0) {
    result = result.filter(p => p.discountPercentage >= minDiscount);
  }

  // --- Availability ---
  if (availability === 'instock') result = result.filter(p => p.stock > 5);
  else if (availability === 'limited') result = result.filter(p => p.stock > 0 && p.stock <= 5);
  else if (availability === 'outofstock') result = result.filter(p => p.stock === 0);

  // --- Retailer trust ---
  if (minTrust != null && minTrust > 0) {
    result = result.filter(p => p.retailerTrustScore >= minTrust);
  }

  return result;
}

export function sortProducts(products, sortBy) {
  const sorted = [...products];
  switch (sortBy) {
    case 'price_asc': return sorted.sort((a, b) => a.price - b.price);
    case 'price_desc': return sorted.sort((a, b) => b.price - a.price);
    case 'rating': return sorted.sort((a, b) => b.rating - a.rating);
    case 'discount': return sorted.sort((a, b) => b.discountPercentage - a.discountPercentage);
    case 'trust': return sorted.sort((a, b) => b.retailerTrustScore - a.retailerTrustScore);
    case 'best_match':
    default:
      return sorted.sort((a, b) => b.dealScore - a.dealScore);
  }
}
