/**
 * Selectors turn stored entities (the stored types at the bottom of types/product.ts and types/orderTypes.ts) into the flat UI contracts the
 * components already use (CartItem, OrderItem, ProductCardProps, ReviewsProps...).
 * This is the one place where products, carts and orders are joined together.
 */
import { DELIVERY_WINDOW_DAYS, MAX_CART_QTY } from '../config/commerce'
import type {
  CartItem,
  CartLine,
  Product,
  ProductCardProps,
  ProductDetailsProps,
  Review,
  ReviewItem,
  ReviewsProps,
  ReviewSummary,
} from '../types/product'
import type {
  Order,
  OrderDetails,
  OrderItem,
  OrderLine,
  SupportAction,
  SupportActionRecord,
} from '../types/orderTypes'
import { formatDate, formatDateShort, formatDeliveryRange, getCurrencySymbol } from './format'

export const indexById = <T extends { id: string }>(list: T[]): Map<string, T> =>
  new Map(list.map((item) => [item.id, item]))

/* ---------- Product ---------- */

export const toProductCardProps = (p: Product): ProductCardProps => ({
  imageUrl: p.images[0],
  imageAlt: `${p.brand} ${p.title}`,
  rating: p.rating,
  reviewCount: p.reviewCount,
  brand: p.brand,
  title: p.title,
  price: p.price,
  mrp: p.mrp,
  currencySymbol: getCurrencySymbol(p.currency),
})

export const toProductDetailsProps = (p: Product): ProductDetailsProps => ({
  imageAlt: `${p.brand} ${p.title}`,
  brand: p.brand,
  title: p.title,
  price: p.price,
  mrp: p.mrp,
  currencySymbol: getCurrencySymbol(p.currency),
  images: p.images,
  sizes: p.sizes,
  outOfStockSizes: p.outOfStockSizes,
  bestPrice: p.offer?.bestPrice,
  couponCode: p.offer?.couponCode,
  couponDiscount: p.offer?.couponDiscount,
})

export const getDiscountPercent = (p: Pick<Product, 'price' | 'mrp'>): number =>
  p.mrp && p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0

/* ---------- Reviews ---------- */

export const toReviewItem = (r: Review): ReviewItem => ({
  id: r.id,
  author: r.author,
  date: formatDate(r.date),
  rating: r.rating,
  text: r.text,
  images: r.images,
  helpfulCount: r.helpfulCount,
  unhelpfulCount: r.unhelpfulCount,
  verified: r.verified,
})

/**
 * Builds the props for <Reviews />. Uses the server's summary when there is one,
 * otherwise derives it from the reviews so a brand-new product still renders.
 */
export const toReviewsProps = (
  reviews: Review[],
  summary: ReviewSummary | null
): ReviewsProps | null => {
  if (!summary && reviews.length === 0) return null

  const stars = [5, 4, 3, 2, 1] as const
  const derived = {
    overallRating: reviews.length
      ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10
      : 0,
    verifiedBuyerCount: reviews.filter((r) => r.verified).length,
    breakdown: stars.map((star) => ({
      star,
      count: reviews.filter((r) => Math.round(r.rating) === star).length,
    })),
    customerPhotos: reviews.flatMap((r) => r.images ?? []),
  }
  const source = summary ?? derived

  return {
    overallRating: source.overallRating,
    verifiedBuyerCount: source.verifiedBuyerCount,
    ratingBreakdown: source.breakdown,
    customerPhotos: source.customerPhotos,
    reviews: reviews.map(toReviewItem),
  }
}

/* ---------- Cart ---------- */

export const toCartItem = (line: CartLine, p: Product): CartItem => ({
  id: line.id,
  productId: p.id,
  imageUrl: p.images[0],
  brand: p.brand,
  title: p.title,
  soldBy: p.soldBy,
  size: line.size,
  // Keep the chosen size selectable even if it has just gone out of stock.
  availableSizes: p.sizes.filter((s) => !p.outOfStockSizes.includes(s) || s === line.size),
  qty: line.qty,
  maxQty: MAX_CART_QTY,
  price: p.price,
  mrp: p.mrp ?? p.price,
  currency: p.currency,
  returnDays: p.returnDays,
  deliveryRange: formatDeliveryRange(DELIVERY_WINDOW_DAYS),
  selected: line.selected,
})

export const selectCartItems = (
  lines: CartLine[],
  productsById: Map<string, Product>
): CartItem[] =>
  lines.flatMap((line) => {
    const product = productsById.get(line.productId)
    return product ? [toCartItem(line, product)] : []
  })

/* ---------- Orders ---------- */

const toOrderItem = (order: Order, line: OrderLine, p: Product): OrderItem => ({
  id: line.id,
  orderId: order.id,
  productId: p.id,
  status: order.status,
  placedOn: formatDate(order.placedOn),
  estimatedDelivery: order.estimatedDelivery ? formatDate(order.estimatedDelivery) : undefined,
  deliveredOn: order.deliveredOn ? formatDate(order.deliveredOn) : undefined,
  deliveredOnShort: order.deliveredOn ? formatDateShort(order.deliveredOn) : undefined,
  brand: p.brand,
  title: p.title,
  imageUrl: p.images[0],
  attributes: [`Color: ${p.colorName}`, `Size: ${line.size}`, `Qty: ${line.qty}`],
  price: line.unitPrice,
  mrp: line.unitMrp,
  discountOnMRP: line.unitMrp - line.unitPrice,
  qty: line.qty,
  currency: order.currency,
  statusLabel: line.statusLabel,
  supportLinks: line.supportLinks,
  deliveredNote: order.deliveryNote,
  rating: line.rating,
})

/**
 * Lines whose product is no longer in the catalog are skipped here. In production,
 * also snapshot title/image on the order line (or have the API embed them) so old
 * orders keep rendering after a product is delisted.
 */
export const selectOrderItems = (
  orders: Order[],
  productsById: Map<string, Product>
): OrderItem[] =>
  orders.flatMap((order) =>
    order.lines.flatMap((line) => {
      const product = productsById.get(line.productId)
      return product ? [toOrderItem(order, line, product)] : []
    })
  )

export const selectOrderDetails = (
  order: Order,
  productsById: Map<string, Product>
): OrderDetails => {
  return { order, items: selectOrderItems([order], productsById) }
}

export const groupItemsByOrder = (items: OrderItem[]): Map<string, OrderItem[]> => {
  const groups = new Map<string, OrderItem[]>()
  items.forEach((item) => {
    const key = item.orderId ?? item.id
    groups.set(key, [...(groups.get(key) ?? []), item])
  })
  return groups
}

/* ---------- Support ---------- */

/** Strips the server-side `availableFor` rule so the UI only receives a plain SupportAction. */
export const toSupportAction = (record: SupportActionRecord): SupportAction => {
  const { availableFor, ...action } = record
  void availableFor
  return action
}
