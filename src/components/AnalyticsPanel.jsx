import { useMemo } from 'react';

export default function AnalyticsPanel({ products }) {
  const stats = useMemo(() => {
    if (!products.length) return null;
    const avgPrice = Math.round(products.reduce((s, p) => s + p.price, 0) / products.length);
    const avgRating = (products.reduce((s, p) => s + p.rating, 0) / products.length).toFixed(1);
    const maxDiscount = Math.max(...products.map(p => p.discountPercentage));
    const avgTrust = Math.round(products.reduce((s, p) => s + p.retailerTrustScore, 0) / products.length);
    return { avgPrice, avgRating, maxDiscount, avgTrust };
  }, [products]);

  if (!stats) return null;

  return (
    <div className="analytics-bar" aria-label="Analytics summary">
      <div className="analytic-item">
        <div className="analytic-label">Avg. Price</div>
        <div className="analytic-value">₹{stats.avgPrice.toLocaleString('en-IN')}</div>
      </div>
      <div className="analytic-item">
        <div className="analytic-label">Avg. Rating</div>
        <div className="analytic-value">⭐ {stats.avgRating}</div>
      </div>
      <div className="analytic-item">
        <div className="analytic-label">Top Discount</div>
        <div className="analytic-value">🔥 {stats.maxDiscount}%</div>
      </div>
      <div className="analytic-item">
        <div className="analytic-label">Avg. Trust</div>
        <div className="analytic-value">🛡 {stats.avgTrust}%</div>
      </div>
    </div>
  );
}
