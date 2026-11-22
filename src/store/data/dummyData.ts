/**
 * Drop-in replacement for the old hand-written dummy file.
 * Same export names, so existing pages keep compiling, but nothing is typed in twice:
 * every value is derived from data/mockDb.ts through the shared selectors.
 *
 * Use it while migrating. New code should call the hooks in hooks/queries.ts and
 * CartProvider instead, because these exports are static snapshots (no live updates).
 */
import { DEFAULT_CURRENCY, DONATION_OPTIONS, PLATFORM_FEE } from '../../config/commerce'
import type { OrderItem, SupportAction } from '../../types/orderTypes'
import type {
  CartItem,
  ProductCardProps,
  ProductDetailsProps,
  RatingBreakdown,
  ReviewItem,
} from '../../types/product'
import {
  indexById,
  selectCartItems,
  selectOrderItems,
  toProductCardProps,
  toProductDetailsProps,
  toReviewItem,
  toSupportAction,
} from '../../utils/selectors'
import { db } from './mockDb'

export { DONATION_OPTIONS, PLATFORM_FEE }

const productsById = indexById(db.products)

/** The jacket is the one product with reviews and a details page in the dummy data. */
const DETAILS_PRODUCT_ID = 'p7'

/** A listing card's data. Renamed from `Product`, which now means the stored catalog entity. */
export type ProductListItem = Omit<ProductCardProps, 'onClick' | 'onWishlist'> & { id: string }
/** @deprecated Use ProductListItem. Kept so old imports keep compiling. */
export type Product = ProductListItem

/** Products sold in the storefront currency, shaped for <ProductCard />. */
export const dummyProducts: ProductListItem[] = db.products
  .filter((p) => p.currency === DEFAULT_CURRENCY)
  .map((p) => ({ id: p.id, ...toProductCardProps(p) }))

export const DUMMY_Details: ProductDetailsProps = toProductDetailsProps(
  productsById.get(DETAILS_PRODUCT_ID)!
)

const jacketSummary = db.reviewSummaries.find((s) => s.productId === DETAILS_PRODUCT_ID)

export const reviews: ReviewItem[] = db.reviews
  .filter((r) => r.productId === DETAILS_PRODUCT_ID)
  .map(toReviewItem)

export const ratingBreakdown: RatingBreakdown[] = jacketSummary?.breakdown ?? []
export const customerPhotos: string[] = jacketSummary?.customerPhotos ?? []

const orderItems: OrderItem[] = selectOrderItems(db.orders, productsById)

export const dummyOrdersInTransit: OrderItem[] = orderItems.filter((i) => i.status === 'in_transit')
export const dummyOrdersDelivered: OrderItem[] = orderItems.filter((i) => i.status === 'delivered')

/** All four actions. For per-status filtering use useSupportActions(status). */
export const DEFAULT_SUPPORT_ACTIONS: SupportAction[] = db.supportActions.map(toSupportAction)

export const dummyItems: CartItem[] = selectCartItems(db.cartLines, productsById)

export default dummyProducts
