// Deal/Best Match Score: 0–100
export function calcDealScore(product, allProducts) {
  const { rating, discountPercentage, stock, price } = product;

  // Price score: cheaper relative to category max price = better
  const catProducts = allProducts.filter(p => p.category === product.category);
  const maxPrice = Math.max(...catProducts.map(p => p.price), 1);
  const priceScore = 1 - (price / maxPrice);

  const ratingScore = (rating / 5.0) * 30;
  const discountScore = (Math.min(discountPercentage, 80) / 80) * 25;
  const trustScore = (product.retailerTrustScore / 100) * 25;
  const stockScore = stock === 0 ? 0 : stock <= 5 ? 5 : 10;
  const priceScorePart = priceScore * 10;

  const total = ratingScore + discountScore + trustScore + stockScore + priceScorePart;
  return Math.round(Math.min(100, Math.max(0, total)));
}
