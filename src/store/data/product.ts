
import type { ProductCardProps } from "../../types/product";

export type Product = Omit<ProductCardProps, "onClick" | "onWishlist"> & {
  id: string;
};

export const dummyProducts: Product[] = [
  {
    id: "p1",
    imageUrl: "https://picsum.photos/seed/levis-tshirt/300/400",
    imageAlt: "Levis white solid lounge t-shirt",
    rating: 4.4,
    reviewCount: 31000,
    brand: "Levis",
    title: "Solid Lounge T-shirt",
    price: 395,
    mrp: 649,
    currencySymbol: "Rs.",
  },
  {
    id: "p2",
    imageUrl: "https://picsum.photos/seed/hrx-tshirt/300/400",
    imageAlt: "HRX black crew neck t-shirt",
    rating: 4.2,
    reviewCount: 18500,
    brand: "HRX by Hrithik Roshan",
    title: "Crew Neck Cotton T-shirt",
    price: 449,
    mrp: 899,
    currencySymbol: "Rs.",
  },
  {
    id: "p3",
    imageUrl: "https://picsum.photos/seed/puma-tshirt/300/400",
    imageAlt: "Puma grey graphic t-shirt",
    rating: 4.6,
    reviewCount: 9800,
    brand: "Puma",
    title: "Graphic Print Regular Fit T-shirt",
    price: 799,
    mrp: 1499,
    currencySymbol: "Rs.",
  },
  {
    id: "p4",
    imageUrl: "https://picsum.photos/seed/roadster-tshirt/300/400",
    imageAlt: "Roadster navy striped t-shirt",
    rating: 4.1,
    reviewCount: 5400,
    brand: "Roadster",
    title: "Striped Round Neck T-shirt",
    price: 349,
    mrp: 599,
    currencySymbol: "Rs.",
  },
  {
    id: "p5",
    imageUrl: "https://picsum.photos/seed/nike-tshirt/300/400",
    imageAlt: "Nike dri-fit black t-shirt",
    rating: 4.7,
    reviewCount: 42300,
    brand: "Nike",
    title: "Dri-FIT Training T-shirt",
    price: 1199,
    mrp: 1699,
    currencySymbol: "Rs.",
  },
  {
    id: "p6",
    imageUrl: "https://picsum.photos/seed/allen-solly-tshirt/300/400",
    imageAlt: "Allen Solly blue polo t-shirt",
    rating: 4.3,
    reviewCount: 7600,
    brand: "Allen Solly",
    title: "Solid Polo Collar T-shirt",
    price: 599,
    // no mrp -> no discount shown
    currencySymbol: "Rs.",
  },
];

export default dummyProducts;