/**
 * The one price formula for the whole app. Cart sidebar, order details and checkout all
 * go through calculatePriceSummary, so a total can never differ between two screens.
 */

/** The minimum an item needs to be priced. CartItem and OrderItem both satisfy it as they are. */
export interface PricedItem {
  /** Per-unit selling price */
  price: number
  /** Per-unit MRP. Missing, or lower than price, means "no discount". */
  mrp?: number
  /** Defaults to 1 */
  qty?: number
}

export interface PriceSummaryOptions {
  /** Flat platform fee, charged once when there is at least one item (cart checkout) */
  platformFee?: number
  /** Delivery fee, charged once when there is at least one item. 0 means "Free". */
  shippingFee?: number
  /** Optional donation added to the total */
  donation?: number
}

export interface PriceSummary {
  /** Total units (sum of quantities) */
  itemCount: number
  totalMRP: number
  discountOnMRP: number
  /** What the items cost after discount: totalMRP - discountOnMRP */
  subtotal: number
  platformFee: number
  shippingFee: number
  donation: number
  total: number
}

/** Rounds to 2 decimals so amounts like 19.99 x 3 never show as 59.969999. */
const roundMoney = (amount: number): number => Math.round((amount + Number.EPSILON) * 100) / 100

export const calculatePriceSummary = (
  items: PricedItem[],
  { platformFee = 0, shippingFee = 0, donation = 0 }: PriceSummaryOptions = {}
): PriceSummary => {
  let itemCount = 0
  let mrpTotal = 0
  let sellingTotal = 0

  for (const item of items) {
    const qty = item.qty ?? 1
    const mrp = item.mrp !== undefined && item.mrp > item.price ? item.mrp : item.price
    itemCount += qty
    mrpTotal += mrp * qty
    sellingTotal += item.price * qty
  }

  const totalMRP = roundMoney(mrpTotal)
  const subtotal = roundMoney(sellingTotal)
  // Fees and donations only apply when there is something to buy.
  const hasItems = items.length > 0
  const fees = {
    platformFee: hasItems ? platformFee : 0,
    shippingFee: hasItems ? shippingFee : 0,
    donation: hasItems ? donation : 0,
  }

  return {
    itemCount,
    totalMRP,
    discountOnMRP: roundMoney(totalMRP - subtotal),
    subtotal,
    ...fees,
    total: roundMoney(subtotal + fees.platformFee + fees.shippingFee + fees.donation),
  }
}
