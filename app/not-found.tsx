
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="not-found-code">404</p>

      <h1>Product not found</h1>

      <p>
        Sorry, we couldn't find the product
        you're looking for.
      </p>

      <Link href="/" className="detail-button">
        Return to homepage
      </Link>
    </main>
  );
}
