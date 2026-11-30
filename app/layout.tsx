import Link from "next/link";
import type { Metadata } from "next";
import { Geist } from "next/font/google";

import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShipYard | Everyday Essentials",
  description:
    "Discover everyday essentials at ShipYard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.className}>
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
          <p>© 2026 ShipYard. Made for everyday living.</p>
        </footer>
      </body>
    </html>
  );
}