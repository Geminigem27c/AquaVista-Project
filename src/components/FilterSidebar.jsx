import { SlidersHorizontal, RotateCcw } from 'lucide-react';

const PRICE_MIN = 0;
const PRICE_MAX = 100000;

export default function FilterSidebar({
  filters, updateFilter, resetFilters,
  categories, categoryCounts, allProducts
}) {
  const { priceMin, priceMax, minRating, minDiscount, availability, minTrust } = filters;

  const toggleCategory = (cat) => {
    const next = filters.categories.includes(cat)
      ? filters.categories.filter(c => c !== cat)
      : [...filters.categories, cat];
    updateFilter('categories', next);
  };

  const leftPct = ((priceMin - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const rightPct = ((priceMax - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;

  const fmt = (v) => v >= 100000 ? '1L+' : `₹${v.toLocaleString('en-IN')}`;

  return (
    <div>
      <div className="sidebar-header">
        <span className="sidebar-title">
          <SlidersHorizontal size={16} color="#00d4ff" /> FILTERS
        </span>
      </div>

      {/* Category */}
      <div className="filter-section">
        <div className="filter-section-title">CATEGORY</div>
        {categories.map(cat => (
          <label key={cat} className="filter-option">
            <input
              type="checkbox"
              checked={filters.categories.includes(cat)}
              onChange={() => toggleCategory(cat)}
              aria-label={`Filter by ${cat}`}
            />
            <span style={{ flex: 1, color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>{cat}</span>
            <span className="count">({categoryCounts[cat] || 0})</span>
          </label>
        ))}
      </div>

      {/* Price */}
      <div className="filter-section">
        <div className="filter-section-title">PRICE RANGE</div>
        <div className="price-slider-wrap">
          <div className="price-display">
            <span>{fmt(priceMin)}</span>
            <span>{fmt(priceMax)}</span>
          </div>
          <div className="dual-range">
            <div className="slider-track" />
            <div className="slider-fill" style={{ left: `${leftPct}%`, right: `${100 - rightPct}%` }} />
            <input type="range" className="range-input" min={PRICE_MIN} max={PRICE_MAX} step={500}
              value={priceMin}
              onChange={e => {
                const v = Math.min(Number(e.target.value), priceMax - 500);
                updateFilter('priceMin', v);
              }}
              aria-label="Minimum price"
            />
            <input type="range" className="range-input" min={PRICE_MIN} max={PRICE_MAX} step={500}
              value={priceMax}
              onChange={e => {
                const v = Math.max(Number(e.target.value), priceMin + 500);
                updateFilter('priceMax', v);
              }}
              aria-label="Maximum price"
            />
          </div>
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="filter-section">
        <div className="filter-section-title">MINIMUM RATING</div>
        <label className="filter-option">
          <input type="radio" name="rating" checked={minRating === 0} onClick={() => updateFilter('minRating', 0)} onChange={() => {}} aria-label="Any rating" />
          <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>Any Rating</span>
        </label>
        {[1, 2, 3, 4, 5].map(r => (
          <label key={r} className="filter-option">
            <input type="radio" name="rating" checked={minRating === r} onClick={() => updateFilter('minRating', minRating === r ? 0 : r)} onChange={() => {}} aria-label={`${r} stars and above`} />
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>
              {'★'.repeat(r)}{'☆'.repeat(5 - r)} & above
            </span>
          </label>
        ))}
      </div>

      {/* Discount */}
      <div className="filter-section">
        <div className="filter-section-title">DISCOUNT</div>
        {[0, 10, 20, 30, 50].map(d => (
          <label key={d} className="filter-option">
            <input type="radio" name="discount" checked={minDiscount === d} onClick={() => updateFilter('minDiscount', d)} onChange={() => {}} aria-label={d === 0 ? 'Any discount' : `${d}% and above`} />
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>{d === 0 ? 'Any Discount' : `${d}% and above`}</span>
          </label>
        ))}
      </div>

      {/* Availability */}
      <div className="filter-section">
        <div className="filter-section-title">AVAILABILITY</div>
        {[
          { val: 'all', label: 'All Items' },
          { val: 'instock', label: 'In Stock' },
          { val: 'limited', label: 'Limited Stock (≤5)' },
          { val: 'outofstock', label: 'Out of Stock' },
        ].map(opt => (
          <label key={opt.val} className="filter-option">
            <input type="radio" name="availability" checked={availability === opt.val} onClick={() => updateFilter('availability', opt.val)} onChange={() => {}} aria-label={opt.label} />
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>{opt.label}</span>
          </label>
        ))}
      </div>

      {/* Retailer Trust */}
      <div className="filter-section">
        <div className="filter-section-title">RETAILER TRUST SCORE</div>
        {[
          { val: 0, label: 'Any' },
          { val: 75, label: 'Trusted (75+)' },
          { val: 90, label: 'Highly Trusted (90+)' },
        ].map(opt => (
          <label key={opt.val} className="filter-option">
            <input type="radio" name="trust" checked={minTrust === opt.val} onClick={() => updateFilter('minTrust', opt.val)} onChange={() => {}} aria-label={opt.label} />
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>{opt.label}</span>
          </label>
        ))}
      </div>

      <button className="reset-btn" onClick={resetFilters} aria-label="Reset all filters">
        <RotateCcw size={13} style={{ display: 'inline', marginRight: 6 }} />
        Reset All Filters
      </button>
    </div>
  );
}
