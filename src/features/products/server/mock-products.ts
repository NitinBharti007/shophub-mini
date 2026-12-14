import type { Product } from "../model/product.types";

export const mockProducts: Product[] = [
  {
    id: "p101",
    name: "Wireless Headphones",
    description: "Bluetooth headphones",
    price: 249900,
    category: "electronics",
    imageUrl: "/products/headphones.jpg",
    stock: 15,
  },
  {
    id: "p102",
    name: "Casual Sneakers",
    description: "Casual sneakers",
    price: 199900,
    category: "fashion",
    imageUrl: "/products/sneakers.jpg",
    stock: 10,
  },
  {
    id: "p103",
    name: "Mechanical Keyboard",
    description: "Mechanical Keyboard",
    price: 349900,
    category: "electronics",
    imageUrl: "/products/keyboard.jpg",
    stock: 20,
  },
  {
    id: "p104",
    name: "Travel Backpack",
    description: "Travel Backpack",
    price: 129900,
    category: "accessories",
    imageUrl: "/products/backpack.jpg",
    stock: 8,
  },
  {
    id: "p105",
    name: "Smartwatch",
    description: "Smartwatch",
    price: 499900,
    category: "electronics",
    imageUrl: "/products/smartwatch.jpg",
    stock: 0,
  },
];
