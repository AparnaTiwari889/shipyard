import Link from "next/link";
import Image from "next/image";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="product-card"
    >
      <div className="product-image">
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={450}
          className="product-photo"
        />
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <h2>{product.name}</h2>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-card-footer">
          <span className="product-price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <span className="view-product">
            View details →
          </span>
        </div>
      </div>
    </Link>
  );
}