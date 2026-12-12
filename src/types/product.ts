export interface ProductCardProps {
  imageUrl: string;
  /** Extra photos for the card slider. Falls back to `imageUrl` when empty. */
  images?: string[];
  imageAlt?: string;
  rating: number;
  reviewCount: number;
  brand: string;
  title: string;
  price: number;
  mrp?: number;
  currencySymbol?: string;
  onClick?: () => void;
  onWishlist?: () => void;
}

export interface ProductDetailsProps extends Omit<ProductCardProps, "imageUrl" | "rating" | "reviewCount"> {
  images?: string[]
  sizes?: string[]
  outOfStockSizes?: string[]
  bestPrice?: number
  couponCode?: string
  couponDiscount?: number
}


export interface FilterOption {
  label: string;
  value: string;
  count?:number;
  color?: string;
}

export type FilterType = "checkbox" | "radio" | "color" | "price";

export interface FilterSection {
  id: string;
  title: string;
  type: FilterType;
  options?: FilterOption[];
  /** show a search icon that reveals a text filter for long option lists */
  searchable?: boolean;
  /** how many options to show before collapsing into "+N more" */
  visibleCount?: number;
  /** price section only */
  min?: number;
  max?: number;
  step?: number;
  currencySymbol?: string;
}

export interface ActiveFilters {
  [sectionId: string]: string[];
}

export interface FilterSidebarProps {
  sections: FilterSection[];
  activeFilters: ActiveFilters;
  onChange: (sectionId: string, value: string, checked: boolean) => void;
  onPriceChange?: (sectionId: string, min: number, max: number) => void;
  onClearAll?: () => void;
}

export const ACCENT = 'var(--primary-color)';

export interface RatingBreakdown {
  star: 1 | 2 | 3 | 4 | 5
  count: number
}

export interface ReviewItem {
  id: string
  author: string
  date: string
  rating: number
  text: string
  images?: string[]
  helpfulCount?: number
  unhelpfulCount?: number
  verified?: boolean
}

export interface ReviewsProps {
  overallRating: number
  verifiedBuyerCount: number
  ratingBreakdown: RatingBreakdown[]
  customerPhotos?: string[]
  reviews: ReviewItem[]
}

export interface CartItem {
  /** Cart line id */
  id: string
  /** ADDED: links the line back to the catalog */
  productId?: string
  imageUrl: string
  brand: string
  title: string
  soldBy: string
  size: string
  availableSizes: string[]
  qty: number
  maxQty?: number
  price: number
  mrp: number
  /** ADDED: ISO currency code */
  currency?: string
  returnDays: number
  deliveryRange: string
  selected: boolean
}

/* ---------------------------------------------------------------------------
 * Stored / server entities (what the API returns and the mock DB holds).
 * utils/selectors.ts turns these into the UI contracts above
 * (ProductCardProps, CartItem, ReviewsProps...).
 * ------------------------------------------------------------------------ */

export type Gender = 'men' | 'women' | 'boys' | 'girls'

export interface ProductOffer {
  bestPrice: number
  couponCode: string
  couponDiscount: number
}

/** Catalog entity: the single source of truth for everything about a product. */
export interface Product {
  id: string
  brand: string
  title: string
  gender: Gender
  /** Filter slug, e.g. 'tshirts' (matches the FilterOption value) */
  category: string
  /** Filter slug, e.g. 'grey' */
  color: string
  /** Display name, e.g. 'Charcoal Gray' */
  colorName: string
  /** images[0] is the thumbnail used by cards, cart and orders */
  images: string[]
  price: number
  mrp?: number
  /** ISO 4217 code, e.g. 'INR' */
  currency: string
  rating: number
  reviewCount: number
  sizes: string[]
  outOfStockSizes: string[]
  soldBy: string
  returnDays: number
  offer?: ProductOffer
}

export interface Review {
  id: string
  productId: string
  author: string
  /** ISO date, e.g. '2026-05-22' */
  date: string
  rating: number
  text: string
  images?: string[]
  helpfulCount?: number
  unhelpfulCount?: number
  verified?: boolean
}

export interface ReviewSummary {
  productId: string
  overallRating: number
  verifiedBuyerCount: number
  breakdown: RatingBreakdown[]
  customerPhotos: string[]
}

/** Stored cart line: only a reference and the shopper's choices. */
export interface CartLine {
  id: string
  productId: string
  size: string
  qty: number
  selected: boolean
}
