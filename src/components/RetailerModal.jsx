import { getTrustTier } from '../utils/trustScore';

function RetailerCard({ retailer, price, originalPrice, isRecommended }) {
  const tier = getTrustTier(retailer.trustScore);
  return (
    <div className={`retailer-card-modal${isRecommended ? ' recommended' : ''}`}>
      <div className="r-name">
        {retailer.logo} {retailer.name}
        {isRecommended && <span className="recommended-tag">⭐ Recommended</span>}
        {retailer.isVerified && <span style={{ fontSize: '0.68rem', color: '#06b6d4', marginLeft: 6 }}>✓ Verified</span>}
      </div>
      <div className="r-row">
        <div className="r-stat">
          <div className="r-stat-val">₹{price.toLocaleString('en-IN')}</div>
          <div className="r-stat-label">Price</div>
        </div>
        <div className="r-stat">
          <div className="r-stat-val">⭐ {retailer.customerRating}</div>
          <div className="r-stat-label">Rating</div>
        </div>
        <div className="r-stat">
          <div className="r-stat-val" style={{ color: tier.color }}>🛡 {retailer.trustScore}%</div>
          <div className="r-stat-label">Trust</div>
        </div>
        <div className="r-stat">
          <div className="r-stat-val">{retailer.deliverySuccessPct}%</div>
          <div className="r-stat-label">Delivery</div>
        </div>
        <div className="r-stat">
          <div className="r-stat-val">{retailer.verifiedPurchasePct}%</div>
          <div className="r-stat-label">Verified</div>
        </div>
      </div>
    </div>
  );
}

export default function RetailerModal({ product, altSellers, onClose }) {
  const { retailer, price, originalPrice, name } = product;

  // Combine primary seller + alt sellers for comparison
  const allSellers = [
    { retailer, price, originalPrice, isMain: true },
    ...altSellers.map(s => ({ retailer: s, price: s.price, originalPrice: s.originalPrice, isMain: false })),
  ];

  // Recommend: highest combined score = (trustScore * 0.6) + (1 - price/maxPrice) * 40
  const maxP = Math.max(...allSellers.map(s => s.price));
  const scored = allSellers.map(s => ({
    ...s,
    score: s.retailer.trustScore * 0.6 + (1 - s.price / maxP) * 40,
  }));
  const bestIdx = scored.indexOf(scored.reduce((best, s) => s.score > best.score ? s : best, scored[0]));

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Retailer details" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close retailer details">✕</button>
        <div className="modal-title">🛍 Seller Details — {name}</div>

        {allSellers.length > 1 && (
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', marginBottom: 12 }}>
            {allSellers.length} sellers offer this product. Compare below:
          </p>
        )}

        {scored.map((s, i) => (
          <RetailerCard
            key={s.retailer.id}
            retailer={s.retailer}
            price={s.price}
            originalPrice={s.originalPrice}
            isRecommended={i === bestIdx}
          />
        ))}

        <div style={{ marginTop: 12, fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>
          Recommendation based on trust score + best price.
        </div>
      </div>
    </div>
  );
}
