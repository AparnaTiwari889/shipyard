import type { Metadata } from "next";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "Shop All Products | ShipYard",
  description:
    "Explore the ShipYard collection of footwear, accessories, electronics, and lifestyle essentials.",
};

export default function Home() {
  return (
    <main>
      <section className="hero">
        <p className="section-label">WELCOME TO SHIPYARD</p>

        <h1>Everyday essentials, made better.</h1>

        <p>
          Discover thoughtfully selected products for your everyday life.
        </p>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <p className="section-label">OUR COLLECTION</p>
            <h2>Explore Products</h2>
          </div>

          <p>{products.length} products available</p>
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