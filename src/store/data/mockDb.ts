/**
 * Mock "database". Every table is normalized: carts and orders reference products
 * by id instead of copying brand/title/image. When a real API exists, delete this
 * file and re-implement services/api.ts with fetch(); nothing else has to change.
 */
import type { CartLine, Product, Review, ReviewSummary } from '../../types/product'
import { productImage } from './productImages'
import type { Order, ShippingAddress, SupportActionRecord, SupportLink } from '../../types/orderTypes'

/* ---------- Products ---------- */

const APPAREL_SIZES = ['S', 'M', 'L', 'XL', 'XXL']

const tee = {
  gender: 'men',
  category: 'tshirts',
  currency: 'INR',
  sizes: APPAREL_SIZES,
  outOfStockSizes: [] as string[],
  soldBy: 'Retail Hub Pvt Ltd',
  returnDays: 14,
} as const

const img = (seed: string, size = '300/400') => {
  const [w, h] = size.split('/').map(Number)
  return productImage(seed, w, h)
}

/** ISO date N days from today (local time), so dummy orders never go stale: ETAs stay in the future. */
const isoDay = (offsetDays: number): string => {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const products: Product[] = [
  { id: 'p1', ...tee, sizes: [...APPAREL_SIZES], brand: 'Levis', title: 'Solid Lounge T-shirt', color: 'white', colorName: 'White', images: [img('levis-tshirt')], price: 395, mrp: 649, rating: 4.4, reviewCount: 31000 },
  { id: 'p2', ...tee, sizes: [...APPAREL_SIZES], brand: 'HRX by Hrithik Roshan', title: 'Crew Neck Cotton T-shirt', color: 'black', colorName: 'Black', images: [img('hrx-tshirt')], price: 449, mrp: 899, rating: 4.2, reviewCount: 18500 },
  { id: 'p3', ...tee, sizes: [...APPAREL_SIZES], brand: 'Puma', title: 'Graphic Print Regular Fit T-shirt', color: 'grey', colorName: 'Grey', images: [img('puma-tshirt')], price: 799, mrp: 1499, rating: 4.6, reviewCount: 9800 },
  { id: 'p4', ...tee, sizes: [...APPAREL_SIZES], brand: 'Roadster', title: 'Striped Round Neck T-shirt', color: 'beige', colorName: 'Beige Stripe', images: [img('roadster-tshirt')], price: 349, mrp: 599, rating: 4.1, reviewCount: 5400 },
  { id: 'p5', ...tee, sizes: [...APPAREL_SIZES], brand: 'Nike', title: 'Dri-FIT Training T-shirt', color: 'black', colorName: 'Black', images: [img('nike-tshirt')], price: 1199, mrp: 1699, rating: 4.7, reviewCount: 42300 },
  // No mrp: shows no discount anywhere
  { id: 'p6', ...tee, sizes: [...APPAREL_SIZES], brand: 'Allen Solly', title: 'Solid Polo Collar T-shirt', color: 'blue', colorName: 'Blue', images: [img('allen-solly-tshirt')], price: 599, rating: 4.3, reviewCount: 7600 },
  {
    id: 'p7', gender: 'men', category: 'jackets', color: 'blue', colorName: 'Blue Washed', currency: 'INR',
    brand: 'Roadster', title: 'Men Blue Washed Denim Jacket',
    images: [img('jacket-1', '500/650'), img('jacket-2', '500/650'), img('jacket-3', '500/650'), img('jacket-4', '500/650')],
    price: 1299, mrp: 2999, rating: 4.5, reviewCount: 65,
    sizes: [...APPAREL_SIZES], outOfStockSizes: [], soldBy: 'Retail Hub Pvt Ltd', returnDays: 14,
    offer: { bestPrice: 1099, couponCode: 'NEW400', couponDiscount: 400 },
  },
  { id: 'p8', gender: 'women', category: 'blazers', color: 'grey', colorName: 'Charcoal Gray', currency: 'USD', brand: 'Vogue Atelier Edit', title: 'Structured Wool-Blend Oversized Blazer', images: [img('wool-blazer', '120/150')], price: 245, mrp: 499, rating: 4.6, reviewCount: 212, sizes: ['XS', 'S', 'M', 'L'], outOfStockSizes: [], soldBy: 'Vogue Atelier', returnDays: 14 },
  { id: 'p9', gender: 'men', category: 'casual-shoes', color: 'white', colorName: 'Chalk White', currency: 'USD', brand: 'Valor Footwear Lab', title: 'Classic Italian Minimalist Sneakers', images: [img('white-sneakers', '120/150')], price: 120, mrp: 249, rating: 4.4, reviewCount: 540, sizes: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'], outOfStockSizes: [], soldBy: 'Valor Retail', returnDays: 14 },
  { id: 'p10', gender: 'men', category: 'tshirts', color: 'beige', colorName: 'Ecru Cream', currency: 'USD', brand: 'Vogue Atelier Modern', title: 'Mulberry Silk Knit Polo', images: [img('knit-polo', '120/150')], price: 185, mrp: 249, rating: 4.5, reviewCount: 98, sizes: ['S', 'M', 'L', 'XL'], outOfStockSizes: [], soldBy: 'Vogue Atelier', returnDays: 14 },
  { id: 'p11', gender: 'men', category: 'tshirts', color: 'yellow', colorName: 'Mustard Yellow', currency: 'INR', brand: 'Leotude', title: 'Men Printed T-shirt', images: [img('leotude-tshirt', '200/260')], price: 529, mrp: 1099, rating: 4.3, reviewCount: 1200, sizes: [...APPAREL_SIZES], outOfStockSizes: [], soldBy: 'LEOTUDE LIFESTYLE PRIVATE LIMITED', returnDays: 7 },
]

/* ---------- Reviews (keyed by productId) ---------- */

const reviews: Review[] = [
  {
    id: 'r1', productId: 'p7', author: 'Vatsal Raj', date: '2026-05-22', rating: 5, verified: true,
    text: 'The denim jacket combines comfort, quality, and timeless style. The fabric feels soft and breathable, while the fit is flattering and comfortable for everyday wear. Its washed finish and premium stitching make it a versatile choice for casual outfits.',
    images: [img('review-1a', '150/150'), img('review-1b', '150/150'), img('review-1c', '150/150')],
    helpfulCount: 0, unhelpfulCount: 0,
  },
  {
    id: 'r2', productId: 'p7', author: 'Pooja', date: '2026-06-30', rating: 4, verified: true,
    text: 'Fabric feels premium and the fitting is excellent.',
    helpfulCount: 0, unhelpfulCount: 0,
  },
]

const reviewSummaries: ReviewSummary[] = [
  {
    productId: 'p7',
    overallRating: 4.5,
    verifiedBuyerCount: 65,
    breakdown: [
      { star: 5, count: 50 },
      { star: 4, count: 7 },
      { star: 3, count: 2 },
      { star: 2, count: 0 },
      { star: 1, count: 6 },
    ],
    customerPhotos: [1, 2, 3, 4].map((n) => img(`review-photo-${n}`, '200/200')),
  },
]

/* ---------- Cart (lines reference products) ---------- */

const cartLines: CartLine[] = [
  { id: 'c1', productId: 'p11', size: 'XL', qty: 1, selected: true },
]

/* ---------- Orders (lines reference products; prices are snapshots) ---------- */

const address: ShippingAddress = {
  name: 'Aarav Mehta',
  lines: ['221 Park Avenue, Apt 5B', 'New York, NY 10003'],
}

const homeAddress: ShippingAddress = {
  name: 'Sophia Martinez',
  lines: ['Apt 702, The Regent Pavilion', '4th Block, 80 Feet Road, Koramangala', 'Bengaluru, Karnataka - 560034'],
  phone: '+91 98450 28190',
  label: 'Home',
}

const itemSupport = (second: string): SupportLink[] => [
  { label: 'Item Support', emphasis: true },
  { label: second },
]

const orders: Order[] = [
  {
    id: 'VV-8493019482', 
    status: 'in_transit',
    placedOn: isoDay(-3), 
    estimatedDelivery: isoDay(2),
    currency: 'USD',
    shippingFee: 0, 
    paymentMethod: 'Visa •••• 4242',
    shippingAddress: homeAddress,
    courier: { name: 'Ramesh Kumar', id: '48108190' },
    payment: { status: 'paid', badge: 'VISA', title: 'Visa ending in 4242', subtitle: 'Prepaid Online Payment', transactionId: 'TXN-9982014', verifiedBy: 'Stripe' },
    lines: [
      { id: 'in1-i1', productId: 'p8', size: 'S', qty: 1, unitPrice: 245, unitMrp: 499, statusLabel: 'Dispatched', supportLinks: itemSupport('Exchange Size') },
      { id: 'in1-i2', productId: 'p9', size: 'EU 42', qty: 1, unitPrice: 120, unitMrp: 249, statusLabel: 'Dispatched', supportLinks: itemSupport('Care Guide') },
    ],
  },
  {
    id: 'VV-462690241', status: 'delivered',
    placedOn: isoDay(-12), deliveredOn: isoDay(-9), deliveryNote: 'Delivered to Concierge Front Desk',
    currency: 'USD', shippingFee: 12, paymentMethod: 'Paid via UPI', shippingAddress: address,
    lines: [{ id: 'd1-i1', productId: 'p10', size: 'M', qty: 1, unitPrice: 185, unitMrp: 249, rating: 4 }],
  },
  {
    id: 'VV-172190331', status: 'delivered',
    placedOn: isoDay(-12), deliveredOn: isoDay(-9), deliveryNote: 'Delivered to Concierge Front Desk',
    currency: 'USD', shippingFee: 12, paymentMethod: 'Paid via UPI', shippingAddress: address,
    lines: [{ id: 'd2-i1', productId: 'p10', size: 'M', qty: 2, unitPrice: 185, unitMrp: 249, rating: 4 }],
  },
]

/* ---------- Support actions (config-driven, filtered by order status) ---------- */

const supportActions: SupportActionRecord[] = [
  { id: 'raise-ticket', title: 'Package Delay or Courier Issue', description: 'Escalate transit bottlenecks with BlueDart senior dispatch officers.', buttonLabel: 'Raise ticket', icon: 'clock', availableFor: ['in_transit'] },
  { id: 'modify-slot', title: 'Change Delivery Address or Date', description: 'Reschedule delivery slot or update gatekeeper instructions.', buttonLabel: 'Modify slot', icon: 'calendar', availableFor: ['in_transit'] },
  { id: 'start-claim', title: 'Damaged / Wrong Item Received', description: 'Instant photo-verified damage claim with replacement dispatched within 24h.', buttonLabel: 'Start claim', icon: 'AlertTriangle', availableFor: ['in_transit', 'delivered'] },
  { id: 'cancel-order', title: 'Cancel Complete Order', description: 'Halt the entire cargo consignment and reverse billing unconditionally.', buttonLabel: 'Cancel order', icon: 'XCircle', tone: 'danger', availableFor: ['in_transit'] },
]

export const db = { products, reviews, reviewSummaries, cartLines, orders, supportActions }
