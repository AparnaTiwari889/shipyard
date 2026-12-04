
import { notFound } from "next/navigation";
import Link from "next/link";
import { products, getProduct } from "@/app/data/products";

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="container">
      <Link href="/" className="back-link">
        ← Back to catalog
      </Link>

      <section className="product-detail">
        <div>
          <div className="product-art">
            {product.name}
          </div>
        </div>

        <div>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <h2>{product.price}</h2>
        </div>
      </section>
    </main>
  );
}
