import type { OrderItem, OrderStatus } from '../types/orderTypes'
import type {
  FilterOption,
  OrderStatusFilter,
  OrderTimelineFilter,
} from '../types/orderFilters'

/** How many calendar years get their own row ("Year 2025", "Year 2024"). Older ones are "Archived". */
const YEAR_ROWS = 2

const daysAgo = (now: Date, days: number) => {
  const d = new Date(now)
  d.setDate(d.getDate() - days)
  return d
}

const monthsAgo = (now: Date, months: number) => {
  const d = new Date(now)
  d.setMonth(d.getMonth() - months)
  return d
}

const yearRows = (now: Date): number[] =>
  Array.from({ length: YEAR_ROWS }, (_, i) => now.getFullYear() - 1 - i)

/** Timeline rows without counts: Last 30 Days, Last 3 Months, the previous years, Archived. */
export const getTimelineDefs = (
  now = new Date()
): { value: OrderTimelineFilter; label: string }[] => [
  { value: 'last_30_days', label: 'Last 30 Days' },
  { value: 'last_3_months', label: 'Last 3 Months' },
  ...yearRows(now).map((y) => ({
    value: `year_${y}` as OrderTimelineFilter,
    label: `Year ${y}`,
  })),
  { value: 'archived', label: 'Archived Orders' },
]

/** `placedOnIso` is the stored ISO date of the order, not the formatted OrderItem.placedOn. */
export const matchesTimeline = (
  placedOnIso: string,
  filter: OrderTimelineFilter | null,
  now = new Date()
): boolean => {
  if (!filter) return true
  const placed = new Date(placedOnIso)
  if (filter === 'last_30_days') return placed >= daysAgo(now, 30)
  if (filter === 'last_3_months') return placed >= monthsAgo(now, 3)
  if (filter === 'archived') {
    const oldestYear = Math.min(...yearRows(now))
    return placed.getFullYear() < oldestYear
  }
  return placed.getFullYear() === Number(filter.slice('year_'.length))
}

const STATUS_MAP: Partial<Record<OrderStatusFilter, OrderStatus>> = {
  in_transit: 'in_transit',
  delivered: 'delivered',
  // 'cancelled' and 'returned' have no stored status yet, so they always count 0.
}

export const matchesStatus = (
  status: OrderStatus,
  selected: OrderStatusFilter[]
): boolean => {
  if (selected.length === 0 || selected.includes('all')) return true
  return selected.some((s) => STATUS_MAP[s] === status)
}

export const matchesSearch = (item: OrderItem, query: string): boolean => {
  // Order ids are stored without '#', but users type them the way they're displayed ("#VV-...").
  const q = query.trim().replace(/^#/, '').toLowerCase()
  if (!q) return true
  return [item.orderId, item.brand, item.title, ...item.attributes]
    .filter(Boolean)
    .some((field) => field!.toLowerCase().includes(q))
}

/** An order item plus the stored ISO date it was placed on, for timeline filtering. */
export interface FilterableOrderItem {
  item: OrderItem
  placedOnIso: string
}

export interface OrderFilterState {
  search: string
  statuses: OrderStatusFilter[]
  timeline: OrderTimelineFilter | null
}

const countOrders = (rows: FilterableOrderItem[]) =>
  new Set(rows.map((r) => r.item.orderId ?? r.item.id)).size

/**
 * Applies all filters and builds the sidebar counts.
 * Counts are orders, not items. Each group's counts respect the other filters
 * (status counts follow search + timeline; timeline counts follow search + status).
 */
export const filterOrders = (
  rows: FilterableOrderItem[],
  { search, statuses, timeline }: OrderFilterState,
  now = new Date()
) => {
  const searched = rows.filter((r) => matchesSearch(r.item, search))
  const inTimeline = searched.filter((r) =>
    matchesTimeline(r.placedOnIso, timeline, now)
  )
  const inStatus = searched.filter((r) => matchesStatus(r.item.status, statuses))

  const statusLabels: Record<OrderStatusFilter, string> = {
    all: 'All Orders',
    in_transit: 'In Transit',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    returned: 'Returned & Refunded',
  }
  const statusOptions: FilterOption<OrderStatusFilter>[] = (
    Object.keys(statusLabels) as OrderStatusFilter[]
  ).map((value) => ({
    value,
    label: statusLabels[value],
    count: countOrders(
      inTimeline.filter((r) =>
        value === 'all' ? true : matchesStatus(r.item.status, [value])
      )
    ),
  }))

  const timelineOptions: FilterOption<OrderTimelineFilter>[] = getTimelineDefs(
    now
  ).map((def) => ({
    ...def,
    count: countOrders(
      inStatus.filter((r) => matchesTimeline(r.placedOnIso, def.value, now))
    ),
  }))

  const items = inTimeline
    .filter((r) => matchesStatus(r.item.status, statuses))
    .map((r) => r.item)

  return { items, statusOptions, timelineOptions }
}
