export type OrderStatusFilter =
  | 'all'
  | 'in_transit'
  | 'delivered'
  | 'cancelled'
  | 'returned'

/** `year_2025` style values are generated from the current date (see utils/orderFilters.ts). */
export type OrderTimelineFilter =
  | 'last_30_days'
  | 'last_3_months'
  | `year_${number}`
  | 'archived'

export interface FilterOption<T extends string> {
  value: T
  label: string
  count: number
}
