import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  getProduct,
  products,
} from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

// Lazy-load the Reviews component
const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => (
    <p className="reviews-loading">
      Loading customer reviews...
    </p>
  ),
});

// Generate static product routes
export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

// Generate metadata for each product
export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;

  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found | ShipYard",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
  };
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
          <Image
            src={product.image}
            alt={product.name}
            width={900}
            height={700}
            className="detail-photo"
          />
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
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          <Link href="/" className="detail-button">
            Continue shopping
          </Link>
        </div>
      </section>

      <Reviews />
    </main>
  );
}