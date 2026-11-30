
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <p className="hero-label">
          YOUR EVERYDAY ESSENTIALS
        </p>

        <h1>
          Find your next
          <br />
          <span>favourite thing.</span>
        </h1>

        <p className="hero-description">
          Discover products designed to make everyday
          life a little better.
        </p>

        <a href="#products" className="hero-button">
          Explore products ↓
        </a>
      </section>

      <section
        className="catalog-section"
        id="products"
      >
        <div className="section-heading">
          <div>
            <p className="section-label">
              THE COLLECTION
            </p>

            <h2>Our products</h2>
          </div>

          <p className="product-count">
            {products.length} products
          </p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
