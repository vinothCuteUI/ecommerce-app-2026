export interface ProductCardProps {
  imageUrl: string;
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

export const ACCENT = "#ff3f6c";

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
  id: string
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
  returnDays: number
  deliveryRange: string
  selected: boolean
}

