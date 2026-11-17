
import type { OrderItem, SupportAction } from "../../types/orderTypes";
import type { ProductCardProps, ProductDetailsProps, RatingBreakdown, ReviewItem } from "../../types/product";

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

export const reviews: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Vatsal Raj',
    date: '22 May 2026',
    rating: 5,
    verified: true,
    text: 'The Tommy Hilfiger T-shirt combines comfort, quality, and timeless style. The fabric feels soft and breathable, while the fit is flattering and comfortable for everyday wear. Its iconic branding and premium finish make it a versatile choice for casual outfits.',
    images: [
      'https://picsum.photos/seed/review-1a/150/150',
      'https://picsum.photos/seed/review-1b/150/150',
      'https://picsum.photos/seed/review-1c/150/150',
    ],
    helpfulCount: 0,
    unhelpfulCount: 0,
  },
  {
    id: 'r2',
    author: 'Pooja',
    date: '30 June 2026',
    rating: 4,
    verified: true,
    text: 'Fabric feels premium and the fitting is excellent.',
    helpfulCount: 0,
    unhelpfulCount: 0,
  },
]

export const DUMMY_Details: ProductDetailsProps  = {
  brand: 'Roadster',
  title: 'Men Blue Washed Denim Jacket',
  price: 1299,
  currencySymbol: 'Rs.',
  mrp: 2999,
  images: [
    'https://picsum.photos/seed/jacket-1/500/650',
    'https://picsum.photos/seed/jacket-2/500/650',
    'https://picsum.photos/seed/jacket-3/500/650',
    'https://picsum.photos/seed/jacket-4/500/650',
  ],
  sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  outOfStockSizes: [],
  bestPrice: 1099,
  couponCode: 'NEW400',
  couponDiscount: 400,
}

// Dummy review data — replace with real data from your API.
export const ratingBreakdown: RatingBreakdown[] = [
  { star: 5, count: 50 },
  { star: 4, count: 7 },
  { star: 3, count: 2 },
  { star: 2, count: 0 },
  { star: 1, count: 6 },
]

export const customerPhotos = [
  'https://picsum.photos/seed/review-photo-1/200/200',
  'https://picsum.photos/seed/review-photo-2/200/200',
  'https://picsum.photos/seed/review-photo-3/200/200',
  'https://picsum.photos/seed/review-photo-4/200/200',
]

export default dummyProducts;


// Dummy data — replace with your orders API response.
export const dummyOrdersInTransit: OrderItem[] = [
  {
    id: 'in1-i1',
    orderId: 'VV-6493019482',
    status: 'in_transit',
    estimatedDelivery: '28 Oct 2026',
    placedOn: '27 Oct 2026',
    brand: 'Vogue Atelier Edit',
    title: 'Structured Wool-Blend Oversized Blazer',
    imageUrl: 'https://picsum.photos/seed/wool-blazer/120/150',
    attributes: ['Color: Charcoal Gray', 'Size: S', 'Qty: 1'],
    price: 245,
    statusLabel: 'Dispatched',
    supportLinks: [
      { label: 'Item Support', emphasis: true },
      { label: 'Exchange Size' },
    ],
  },
  {
    id: 'in1-i2',
    orderId: 'VV-8493019482',
    status: 'in_transit',
    estimatedDelivery: '28 Oct 2026',
    placedOn: '27 Oct 2026',
    brand: 'Valor Footwear Lab',
    title: 'Classic Italian Minimalist Sneakers',
    imageUrl: 'https://picsum.photos/seed/white-sneakers/120/150',
    attributes: ['Color: Chalk White', 'Size: EU 42', 'Qty: 1'],
    price: 120,
    statusLabel: 'Dispatched',
    supportLinks: [
      { label: 'Item Support', emphasis: true },
      { label: 'Care Guide' },
    ],
  },
  
]

export const dummyOrdersDelivered: OrderItem[] = [
  {
    id: 'd1-i1',
    orderId: 'VV-462690241',
    status: 'delivered',
    deliveredOn: '18 Oct 2026',
    placedOn: '16 Oct 2026',
    deliveredOnShort: '18 Oct',
    brand: 'Vogue Atelier Modern',
    title: 'Mulberry Silk Knit Polo',
    imageUrl: 'https://picsum.photos/seed/knit-polo/120/150',
    attributes: ['Size: M', 'Color: Ecru Cream', 'Qty: 1'],
    price: 185,
    deliveredNote: 'Delivered to Concierge Front Desk',
    rating: 4,
  },
  {
    id: 'd2-i1',
    orderId: 'VV-172190331',
    status: 'delivered',
    deliveredOn: '18 Oct 2026',
    placedOn: '16 Oct 2026',
    deliveredOnShort: '18 Oct',
    brand: 'Vogue Atelier Modern',
    title: 'Mulberry Silk Knit Polo',
    imageUrl: 'https://picsum.photos/seed/knit-polo/120/150',
    attributes: ['Size: M', 'Color: Ecru Cream', 'Qty: 1'],
    price: 185,
    deliveredNote: 'Delivered to Concierge Front Desk',
    rating: 4,
  }
]



export const DEFAULT_SUPPORT_ACTIONS: SupportAction[] = [
  {
    id: 'raise-ticket',
    title: 'Package Delay or Courier Issue',
    description:
      'Escalate transit bottlenecks with BlueDart senior dispatch officers.',
    buttonLabel: 'Raise ticket',
    icon: "clock"
  },
  {
    id: 'modify-slot',
    title: 'Change Delivery Address or Date',
    description: 'Reschedule delivery slot or update gatekeeper instructions.',
    buttonLabel: 'Modify slot',
    icon: "calendar"
  },
  {
    id: 'start-claim',
    title: 'Damaged / Wrong Item Received',
    description:
      'Instant photo-verified damage claim with replacement dispatched within 24h.',
    buttonLabel: 'Start claim',
    icon: "AlertTriangle",
  },
  {
    id: 'cancel-order',
    title: 'Cancel Complete Order',
    description:
      'Halt the entire cargo consignment and reverse billing unconditionally.',
    buttonLabel: 'Cancel order',
    icon: "XCircle",
    tone: 'danger',
  },
]