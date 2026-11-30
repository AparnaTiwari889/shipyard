
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProduct,
  products,
} from "../../data/products";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetails({
  params,
}: ProductPageProps) {
  const { id } = await params;

  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="detail-page">
      <Link href="/" className="back-link">
        ← Back to all products
      </Link>

      <section className="detail-card">
        <div className="detail-image">
          <span>{product.image}</span>
        </div>

        <div className="detail-info">
          <p className="product-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          <p className="detail-description">
            {product.description}
          </p>

          <p className="detail-price">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          <p className="stock-status">
            {product.inStock
              ? "✓ In stock"
              : "Currently unavailable"}
          </p>

          <h2 className="features-heading">
            Product features
          </h2>

          <ul className="features-list">
            {product.features.map((feature) => (
              <li key={feature}>
                {feature}
              </li>
            ))}
          </ul>

          <Link
            href="/"
            className="detail-button"
          >
            Continue shopping
          </Link>
        </div>
      </section>
    </main>
  );
}
