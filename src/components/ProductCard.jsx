import { Heart, ShoppingCart } from 'lucide-react';
import { getTrustTier } from '../utils/trustScore';
import { ALTERNATE_SELLERS } from '../data/products';

function StarRating({ rating }) {
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} style={{ color: i <= Math.round(rating) ? '#f59e0b' : '#d1d5db' }}>★</span>
      ))}
    </span>
  );
}

function StockBadge({ stock }) {
  if (stock === 0) return <span className="stock-badge stock-out">🔴 Out of Stock</span>;
  if (stock <= 5) return <span className="stock-badge stock-limited">🔴 Only {stock} left!</span>;
  return <span className="stock-badge stock-ok">✅ In Stock</span>;
}

export default function ProductCard({ product, isWishlisted, onWishlist, onOpenRetailer, onAddToCart }) {
  const {
    id, name, description, price, originalPrice, discountPercentage,
    rating, reviewCount, stock, image, retailer, retailerTrustScore, dealScore,
  } = product;

  const tier = getTrustTier(retailerTrustScore);
  const altSellers = ALTERNATE_SELLERS[id] || [];

  const fmt = (v) => `₹${v.toLocaleString('en-IN')}`;
  const saved = originalPrice - price;

  return (
    <article className="product-card-outer" role="listitem" aria-label={name}>
      <div className="product-card-inner">

        {/* Discount badge */}
        {discountPercentage > 0 && (
          <div className="discount-badge" aria-label={`${discountPercentage}% discount`}>
            🔥 −{discountPercentage}%
          </div>
        )}

        {/* Wishlist */}
        <button
          className={`wishlist-btn${isWishlisted ? ' active' : ''}`}
          onClick={onWishlist}
          aria-label={isWishlisted ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
        >
          <Heart size={15} />
        </button>

        {/* Image */}
        <div className="product-img-wrap">
          <img
            className="product-img"
            src={image}
            alt={name}
            loading="lazy"
            onError={e => { e.target.src = `https://placehold.co/300x300/f8fafc/94a3b8?text=${encodeURIComponent(name)}`; }}
          />
        </div>

        {/* Info */}
        <div className="product-info">
          <div className="product-name">{name}</div>
          <div className="product-desc">{description}</div>

          {/* Price */}
          <div className="price-row">
            <span className="price-current">{fmt(price)}</span>
            {originalPrice > price && (
              <>
                <span className="price-original">{fmt(originalPrice)}</span>
                <span className="price-saved">Save {fmt(saved)}</span>
              </>
            )}
          </div>

          {/* Rating */}
          <div className="rating-row">
            <StarRating rating={rating} />
            <span className="rating-num">{rating}</span>
            <span className="review-count">({reviewCount.toLocaleString('en-IN')})</span>
            {/* Deal score badge */}
            {dealScore >= 70 && (
              <span className="deal-badge">🏆 {dealScore}%</span>
            )}
          </div>

          {/* Stock */}
          <div><StockBadge stock={stock} /></div>

          {/* Trust */}
          <button
            className="trust-badge"
            onClick={() => onOpenRetailer(product, altSellers)}
            aria-label={`${retailer.name} trust score ${retailerTrustScore}%. Click for details.`}
          >
            <span style={{ color: tier.color }}>🛡 Retailer Trust {retailerTrustScore}%</span>
            {altSellers.length > 0 && (
              <span style={{ fontSize: '0.65rem', color: '#64748b', marginLeft: 4 }}>+{altSellers.length} seller{altSellers.length > 1 ? 's' : ''}</span>
            )}
          </button>

          {/* Add to cart */}
          {stock > 0 && (
            <button
              onClick={onAddToCart}
              aria-label={`Add ${name} to cart`}
              style={{
                width: '100%', marginTop: 8, padding: '7px',
                background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
                color: '#fff', border: 'none', borderRadius: 8,
                cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.8rem', fontWeight: 600,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                transition: 'opacity 0.2s',
              }}
              onMouseOver={e => e.currentTarget.style.opacity = '0.85'}
              onMouseOut={e => e.currentTarget.style.opacity = '1'}
            >
              <ShoppingCart size={14} /> Add to Cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
