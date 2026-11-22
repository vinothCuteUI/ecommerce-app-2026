export interface SupportLink {
  label: string
  /** Renders darker and bolder, like "ITEM SUPPORT" in the design */
  emphasis?: boolean
}

export interface OrderItem {
  id: string
   /** Order id as stored, e.g. "VV-8493019482". Add the "#" for display with formatOrderId. */
  orderId?: string
  /** ADDED: links the item back to the catalog (product page, buy again) */
  productId?: string
  brand: string
  title: string
  imageUrl: string
  /** Joined with " • ", e.g. ['Charcoal Gray', 'Size: S', 'Qty: 1'] */
  attributes: string[]
  price: number
  mrp?: number
  discountOnMRP?: number
  /** In-transit cards: grey chip next to the price, e.g. "Dispatched" */
  statusLabel?: string
  /** In-transit cards: links under the action buttons */
  supportLinks?: SupportLink[]
  /** Delivered cards: teal note next to the price */
  deliveredNote?: string
  /** Delivered cards: 0-5 */
  rating?: number
  /** ISO currency code used to format prices. Defaults to USD. */
  currency?: string
  status: 'in_transit' | 'delivered'
  /** Preformatted, e.g. "Monday, 28 Oct" */
  estimatedDelivery?: string
  /** Preformatted, e.g. "18 Oct 2024" */
  deliveredOn?: string
  /** Used in the green pill, e.g. "18 Oct". Falls back to deliveredOn. */
  deliveredOnShort?: string
  placedOn?: string
  qty?: number
}

export interface SupportAction {
  id: string
  title: string
  description: string
  buttonLabel: string
  icon:string
  tone?: 'default' | 'danger'
  disabled?: boolean
}

export interface SupportHelpline {
  brandLabel?: string
  phone?: string
  availability?: string
}


export interface OrderSupportProps {
  orderId: string
  actions?: SupportAction[]
  onAction?: (actionId: string) => void
  helpline?: SupportHelpline
  onStartChat?: () => void
  accentColor?: string
  className?: string
}

/* ---------------------------------------------------------------------------
 * Stored / server entities (what the API returns and the mock DB holds).
 * utils/selectors.ts turns these into the UI contracts above.
 * ------------------------------------------------------------------------ */

export type OrderStatus = OrderItem['status']

export interface ShippingAddress {
  name: string
  lines: string[]
  phone?: string
  /** Badge next to the heading, e.g. "Home" or "Work" */
  label?: string
}

export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'refunded'

/** How and whether an order was paid. Shown by PaymentInformation. */
export interface PaymentInfo {
  status: PaymentStatus
  /** Short badge text, e.g. "VISA", "UPI", "COD" */
  badge: string
  /** e.g. "Visa ending in 4242" */
  title: string
  /** e.g. "Prepaid Online Payment" */
  subtitle?: string
  /** Stored without '#'. Shown as "#TXN-9982014" */
  transactionId?: string
  /** Payment gateway name, e.g. "Stripe". Shows the verified line when set. */
  verifiedBy?: string
}

/** Delivery partner assigned to an in-transit order. */
export interface CourierExecutive {
  name: string
  /** Full id; the card only shows the last 4 digits */
  id: string
}

/** One purchased product inside an order. */
export interface OrderLine {
  id: string
  productId: string
  size: string
  qty: number
  /** Price paid per unit: a snapshot at purchase time, never recomputed from the catalog */
  unitPrice: number
  unitMrp: number
  statusLabel?: string
  supportLinks?: SupportLink[]
  rating?: number
}

/** Stored order. Dates are ISO strings; ids have no '#'. */
export interface Order {
  id: string
  status: OrderStatus
  placedOn: string
  estimatedDelivery?: string
  deliveredOn?: string
  deliveryNote?: string
  currency: string
  /** Delivery fee actually charged. 0 means "Free". */
  shippingFee: number
  /** Platform fee actually charged at checkout (snapshot, like unitPrice). Omit if none. */
  platformFee?: number
  /** Donation added at checkout (snapshot). Omit if none. */
  donation?: number
  paymentMethod: string
  shippingAddress: ShippingAddress
  /** Assigned delivery partner (in-transit orders) */
  courier?: CourierExecutive
  /** Structured payment details; paymentMethod stays as the plain-text fallback */
  payment?: PaymentInfo
  lines: OrderLine[]
}

/**
 * Everything the order details page needs.
 * Totals are not stored here. Get them from the same hook the cart uses:
 *   usePriceSummary(items, { platformFee: order.platformFee, shippingFee: order.shippingFee, donation: order.donation })
 */
export interface OrderDetails {
  order: Order
  items: OrderItem[]
}

/** A SupportAction plus the order statuses it is offered for (stripped before reaching the UI). */
export interface SupportActionRecord extends SupportAction {
  availableFor: OrderStatus[]
}
