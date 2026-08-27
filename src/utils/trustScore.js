// Weighted Trust Score: 0–100
export function calcTrustScore(retailer) {
  const {
    customerRating,
    reviewCount,
    verifiedPurchasePct,
    deliverySuccessPct,
    returnRate,
    accountAgeYears,
    isVerified,
  } = retailer;

  // Normalize log of review count (log10(10000) ≈ 4, so max ~4 → 25 each unit)
  const reviewNorm = Math.min(Math.log10(reviewCount + 1) / 4, 1);

  const score =
    (customerRating / 5.0) * 40 +
    reviewNorm * 15 +
    (verifiedPurchasePct / 100) * 15 +
    (deliverySuccessPct / 100) * 15 +
    (1 - returnRate) * 5 +
    (Math.min(accountAgeYears, 5) / 5) * 5 +
    (isVerified ? 5 : 0);

  return Math.round(Math.min(100, Math.max(0, score)));
}

export function getTrustTier(score) {
  if (score >= 90) return { label: 'Highly Trusted', color: '#10b981', bg: '#ecfdf5' };
  if (score >= 75) return { label: 'Trusted', color: '#22c55e', bg: '#f0fdf4' };
  if (score >= 60) return { label: 'Moderate', color: '#f59e0b', bg: '#fffbeb' };
  return { label: 'Low Trust', color: '#ef4444', bg: '#fef2f2' };
}
