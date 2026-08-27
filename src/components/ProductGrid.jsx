import ProductCard from './ProductCard';

export default function ProductGrid({ products, wishlist, onWishlist, onOpenRetailer, onAddToCart }) {
  return (
    <div className="product-grid" role="list" aria-label="Product listings">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          isWishlisted={wishlist.has(product.id)}
          onWishlist={() => onWishlist(product.id)}
          onOpenRetailer={onOpenRetailer}
          onAddToCart={() => onAddToCart(product.id)}
        />
      ))}
    </div>
  );
}
