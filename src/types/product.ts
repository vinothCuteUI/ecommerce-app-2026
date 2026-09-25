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