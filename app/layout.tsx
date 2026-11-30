
import Link from "next/link";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShipYard | Everyday Essentials",
  description:
    "Discover everyday essentials at ShipYard. Explore footwear, accessories, electronics, and lifestyle products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="logo">
            Ship<span>Yard.</span>
          </Link>

          <nav>
            <Link href="/">Home</Link>
            <a href="/#products">Products</a>
          </nav>
        </header>

        {children}

        <footer className="site-footer">
          <p>
            © 2026 ShipYard. Made for everyday living.
          </p>
        </footer>
      </body>
    </html>
  );
}
