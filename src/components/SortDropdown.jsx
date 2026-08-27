export default function SortDropdown({ sortBy, setSortBy }) {
  return (
    <div className="sort-wrap">
      <label htmlFor="sort-select" style={{ whiteSpace: 'nowrap' }}>Sort By</label>
      <select
        id="sort-select"
        className="sort-select"
        value={sortBy}
        onChange={e => setSortBy(e.target.value)}
        aria-label="Sort products"
      >
        <option value="best_match">Best Match</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
        <option value="rating">Top Rated</option>
        <option value="discount">Highest Discount</option>
        <option value="trust">Most Trusted Seller</option>
      </select>
    </div>
  );
}
