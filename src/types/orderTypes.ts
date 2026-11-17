export interface SupportLink {
  label: string
  /** Renders darker and bolder, like "ITEM SUPPORT" in the design */
  emphasis?: boolean
}

export interface OrderItem {
  id: string
   /** e.g. "#VV-8493019482" */
  orderId?: string
  brand: string
  title: string
  imageUrl: string
  /** Joined with " • ", e.g. ['Charcoal Gray', 'Size: S', 'Qty: 1'] */
  attributes: string[]
  price: number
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
