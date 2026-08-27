import { Heart, ShoppingCart, User, Search } from 'lucide-react';

export default function Navbar({ searchQuery, setSearchQuery, wishlistCount, cartCount }) {
  return (
    <header className="header" role="banner">
      {/* Logo */}
      <div className="logo-area">
        <div className="logo-icon" aria-hidden="true">🌊</div>
        <div className="logo-text">
          <h1>AQUAVISTA</h1>
          <p>Discover. Compare. Choose Better.</p>
        </div>
      </div>

      {/* Search */}
      <div className="search-bar-wrap">
        <Search className="search-icon" size={18} aria-hidden="true" />
        <input
          className="search-input"
          type="search"
          placeholder='Search products or describe what you want...'
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          aria-label="Search products"
        />
      </div>

      {/* Actions */}
      <nav className="header-actions" aria-label="Header actions">
        <button className="header-btn" aria-label={`Wishlist, ${wishlistCount} items`}>
          <Heart size={20} />
          <span>Wishlist</span>
          {wishlistCount > 0 && <span className="cart-badge">{wishlistCount}</span>}
        </button>
        <button className="header-btn" aria-label="Sign In">
          <User size={20} />
          <span>Sign In</span>
        </button>
        <button className="header-btn" aria-label={`Cart, ${cartCount} items`} style={{ position: 'relative' }}>
          <ShoppingCart size={20} />
          <span>Cart</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </nav>
    </header>
  );
}
