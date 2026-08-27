import { useState, useMemo, useCallback } from 'react';
import Navbar from './components/Navbar';
import FilterSidebar from './components/FilterSidebar';
import ActiveFilterChips from './components/ActiveFilterChips';
import SortDropdown from './components/SortDropdown';
import AnalyticsPanel from './components/AnalyticsPanel';
import ProductGrid from './components/ProductGrid';
import NoResults from './components/NoResults';
import BenefitsBar from './components/BenefitsBar';
import RetailerModal from './components/RetailerModal';
import { MASTER_PRODUCTS } from './data/products';
import { filterProducts, sortProducts } from './utils/filterProducts';
import { calcDealScore } from './utils/dealScore';

const CATEGORIES = ['Electronics', 'Apparel', 'Footwear', 'Home & Kitchen', 'Beauty'];

// Pre-compute deal scores once
const ENRICHED_PRODUCTS = MASTER_PRODUCTS.map(p => ({
  ...p,
  dealScore: calcDealScore(p, MASTER_PRODUCTS),
}));

const DEFAULT_FILTERS = {
  categories: [],
  priceMin: 0,
  priceMax: 100000,
  minRating: 0,
  minDiscount: 0,
  availability: 'all',
  minTrust: 0,
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ ...DEFAULT_FILTERS });
  const [sortBy, setSortBy] = useState('best_match');
  const [wishlist, setWishlist] = useState(new Set());
  const [retailerModal, setRetailerModal] = useState(null); // { product, altSellers }
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const updateFilter = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS });
    setSearchQuery('');
  }, []);

  // FILTER → SORT pipeline (never mutates ENRICHED_PRODUCTS)
  const filteredProducts = useMemo(
    () => filterProducts(ENRICHED_PRODUCTS, filters, searchQuery),
    [filters, searchQuery]
  );

  const displayProducts = useMemo(
    () => sortProducts(filteredProducts, sortBy),
    [filteredProducts, sortBy]
  );

  // Dynamic category counts from full set (not filtered)
  const categoryCounts = useMemo(() => {
    const counts = {};
    ENRICHED_PRODUCTS.forEach(p => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const toggleWishlist = useCallback((id) => {
    setWishlist(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const openRetailerModal = useCallback((product, altSellers) => {
    setRetailerModal({ product, altSellers });
  }, []);

  // Active chips builder
  const activeChips = useMemo(() => {
    const chips = [];
    if (filters.categories.length > 0) {
      filters.categories.forEach(c =>
        chips.push({ key: 'category', value: c, label: c })
      );
    }
    if (filters.priceMin > 0 || filters.priceMax < 100000) {
      chips.push({
        key: 'price', value: null,
        label: `₹${filters.priceMin.toLocaleString('en-IN')} – ₹${filters.priceMax >= 100000 ? '1L+' : filters.priceMax.toLocaleString('en-IN')}`,
      });
    }
    if (filters.minRating > 0)
      chips.push({ key: 'minRating', value: filters.minRating, label: `${filters.minRating}★ & above` });
    if (filters.minDiscount > 0)
      chips.push({ key: 'minDiscount', value: filters.minDiscount, label: `${filters.minDiscount}%+ Discount` });
    if (filters.availability !== 'all')
      chips.push({ key: 'availability', value: filters.availability, label: filters.availability === 'instock' ? 'In Stock' : filters.availability === 'limited' ? 'Limited Stock' : 'Out of Stock' });
    if (filters.minTrust > 0)
      chips.push({ key: 'minTrust', value: filters.minTrust, label: `Trusted (${filters.minTrust}+)` });
    return chips;
  }, [filters]);

  const removeChip = useCallback((chip) => {
    if (chip.key === 'category') {
      setFilters(prev => ({ ...prev, categories: prev.categories.filter(c => c !== chip.value) }));
    } else if (chip.key === 'price') {
      setFilters(prev => ({ ...prev, priceMin: 0, priceMax: 100000 }));
    } else if (chip.key === 'minRating') {
      setFilters(prev => ({ ...prev, minRating: 0 }));
    } else if (chip.key === 'minDiscount') {
      setFilters(prev => ({ ...prev, minDiscount: 0 }));
    } else if (chip.key === 'availability') {
      setFilters(prev => ({ ...prev, availability: 'all' }));
    } else if (chip.key === 'minTrust') {
      setFilters(prev => ({ ...prev, minTrust: 0 }));
    }
  }, []);

  const sidebarProps = {
    filters, updateFilter, resetFilters,
    categories: CATEGORIES, categoryCounts,
    allProducts: ENRICHED_PRODUCTS,
  };

  return (
    <>
      {/* Floating bubbles */}
      <div className="bubbles-container" aria-hidden="true">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="bubble" style={{
            left: `${8 + i * 8}%`,
            width: `${10 + (i % 4) * 8}px`,
            height: `${10 + (i % 4) * 8}px`,
            animationDuration: `${12 + i * 2}s`,
            animationDelay: `${i * 1.5}s`,
          }} />
        ))}
      </div>

      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        wishlistCount={wishlist.size}
        cartCount={cartCount}
      />

      <div className="app-layout">
        {/* Mobile filter toggle */}
        <button className="filter-toggle-btn" onClick={() => setMobileFiltersOpen(true)} aria-label="Open filters">
          <span>⚙</span> Filters {activeChips.length > 0 && `(${activeChips.length})`}
        </button>

        {/* Desktop sidebar */}
        <aside className="glass-panel filter-sidebar" aria-label="Filters">
          <FilterSidebar {...sidebarProps} />
        </aside>

        {/* Mobile drawer */}
        {mobileFiltersOpen && (
          <div className="drawer-overlay" onClick={() => setMobileFiltersOpen(false)}>
            <div className="drawer-panel" onClick={e => e.stopPropagation()}>
              <button style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '1.4rem', cursor: 'pointer', float: 'right' }} onClick={() => setMobileFiltersOpen(false)}>✕</button>
              <FilterSidebar {...sidebarProps} />
            </div>
          </div>
        )}

        <main className="main-content" id="main-content">
          {/* Header row */}
          <div className="content-header">
            <h2 className="product-count">
              <span>{displayProducts.length}</span> Products Found
            </h2>
            <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
          </div>

          {/* Active chips */}
          {activeChips.length > 0 && (
            <ActiveFilterChips
              chips={activeChips}
              onRemove={removeChip}
              onClearAll={resetFilters}
            />
          )}

          {/* Analytics */}
          <AnalyticsPanel products={displayProducts} />

          {/* Results */}
          {displayProducts.length === 0 ? (
            <NoResults onReset={resetFilters} />
          ) : (
            <ProductGrid
              products={displayProducts}
              wishlist={wishlist}
              onWishlist={toggleWishlist}
              onOpenRetailer={openRetailerModal}
              onAddToCart={() => setCartCount(c => c + 1)}
            />
          )}
        </main>
      </div>

      <BenefitsBar />

      {retailerModal && (
        <RetailerModal
          product={retailerModal.product}
          altSellers={retailerModal.altSellers}
          onClose={() => setRetailerModal(null)}
        />
      )}
    </>
  );
}
