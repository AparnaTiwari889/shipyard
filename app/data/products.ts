export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  features: string[];
  inStock: boolean;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 1299,
    category: "Footwear",
    description:
      "Lightweight running shoes designed for everyday comfort and smooth movement.",
    image: "/products/wave-runner.jpg",
    features: [
      "Lightweight design",
      "Breathable material",
      "Comfortable cushioning",
    ],
    inStock: true,
  },
  {
    id: "urban-backpack",
    name: "Urban Backpack",
    price: 899,
    category: "Accessories",
    description:
      "A stylish backpack with spacious storage for work, college, and travel.",
    image: "/products/urban-backpack.jpg",
    features: [
      "Water-resistant fabric",
      "Multiple compartments",
      "Padded shoulder straps",
    ],
    inStock: true,
  },
  {
    id: "classic-watch",
    name: "Classic Watch",
    price: 1599,
    category: "Accessories",
    description:
      "A timeless wristwatch that combines a clean design with everyday functionality.",
    image: "/products/classic-watch.jpg",
    features: ["Minimal dial", "Adjustable strap", "Classic design"],
    inStock: true,
  },
  {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    price: 2199,
    category: "Electronics",
    description:
      "Enjoy your favourite music with comfortable wireless headphones.",
    image: "/products/wireless-headphones.jpg",
    features: [
      "Wireless connectivity",
      "Soft ear cushions",
      "Long battery life",
    ],
    inStock: true,
  },
  {
    id: "travel-bottle",
    name: "Travel Bottle",
    price: 499,
    category: "Lifestyle",
    description:
      "A reusable bottle that keeps you hydrated at home, work, or on the go.",
    image: "/products/travel-bottle.jpg",
    features: ["Reusable design", "Easy to carry", "Leak-resistant lid"],
    inStock: true,
  },
  {
    id: "street-sunglasses",
    name: "Street Sunglasses",
    price: 699,
    category: "Accessories",
    description:
      "Modern sunglasses with a versatile frame for your everyday style.",
    image: "/products/street-sunglasses.jpg",
    features: ["Lightweight frame", "Modern design", "Comfortable fit"],
    inStock: true,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}