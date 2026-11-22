import React from 'react'
import { Check, ListFilter, SlidersHorizontal } from 'lucide-react'
import type {
  FilterOption,
  OrderStatusFilter,
  OrderTimelineFilter,
} from '../../../types/orderFilters'
import { getTimelineDefs } from '../../../utils/orderFilters'

const DEFAULT_STATUS_OPTIONS: FilterOption<OrderStatusFilter>[] = [
  { value: 'all', label: 'All Orders', count: 0 },
  { value: 'in_transit', label: 'In Transit', count: 0 },
  { value: 'delivered', label: 'Delivered', count: 0 },
  { value: 'cancelled', label: 'Cancelled', count: 0 },
  { value: 'returned', label: 'Returned & Refunded', count: 0 },
]

const DEFAULT_TIMELINE_OPTIONS: FilterOption<OrderTimelineFilter>[] =
  getTimelineDefs().map((def) => ({ ...def, count: 0 }))

export interface OrderFilterSidebarProps {
  search: string
  onSearchChange: (value: string) => void
  /** Selected statuses. Empty array or ['all'] means "All Orders". */
  selectedStatuses: OrderStatusFilter[]
  onStatusesChange: (value: OrderStatusFilter[]) => void
  selectedTimeline: OrderTimelineFilter | null
  onTimelineChange: (value: OrderTimelineFilter | null) => void
  onClearAll?: () => void
  statusOptions?: FilterOption<OrderStatusFilter>[]
  timelineOptions?: FilterOption<OrderTimelineFilter>[]
  className?: string
}

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h4 className='text-[11px] font-semibold tracking-[0.15em] text-gray-600 uppercase mb-3'>
    {children}
  </h4>
)

const OrderFilterSidebar: React.FC<OrderFilterSidebarProps> = ({
  search,
  onSearchChange,
  selectedStatuses,
  onStatusesChange,
  selectedTimeline,
  onTimelineChange,
  onClearAll,
  statusOptions = DEFAULT_STATUS_OPTIONS,
  timelineOptions = DEFAULT_TIMELINE_OPTIONS,
  className = '',
}) => {
  const isAll =
    selectedStatuses.length === 0 || selectedStatuses.includes('all')

  const isStatusChecked = (value: OrderStatusFilter) =>
    value === 'all' ? isAll : !isAll && selectedStatuses.includes(value)

  const toggleStatus = (value: OrderStatusFilter) => {
    if (value === 'all') {
      onStatusesChange(['all'])
      return
    }
    const current = isAll ? [] : selectedStatuses
    const next = current.includes(value)
      ? current.filter((s) => s !== value)
      : [...current, value]
    onStatusesChange(next.length ? next : ['all'])
  }

  const handleClearAll = () => {
    if (onClearAll) return onClearAll()
    onSearchChange('')
    onStatusesChange(['all'])
    onTimelineChange(null)
  }

  return (
    <aside
      className={`w-full max-w-xs rounded-2xl bg-white p-5 shadow-sm ${className}`}
    >
      {/* Header */}
      <div className='flex items-center justify-between mb-6'>
        <div className='flex items-center gap-2'>
          <SlidersHorizontal
            size={16}
            style={{ color: 'var(--primary-text)' }}
          />
          <h3 className='text-[15px] font-semibold tracking-wider text-gray-900 uppercase'>
            Filter Orders
          </h3>
        </div>
        <button
          type='button'
          onClick={handleClearAll}
          className='text-[11px] font-bold tracking-wider uppercase cursor-pointer hover:opacity-80'
          style={{ color: 'var(--primary-text)' }}
        >
          Clear All
        </button>
      </div>

      {/* Search */}
      <label className='flex items-center gap-3 rounded-md border border-gray-400 bg-gray-50 px-3 py-2.5 mb-7 focus-within:border-(--primary-color)'>
        <ListFilter size={16} className='text-gray-500 shrink-0' />
        <input
          type='text'
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder='Search in orders...'
          className='w-full bg-transparent text-[13px] text-gray-800 placeholder:text-gray-500 outline-none'
        />
      </label>

      {/* Order status */}
      <section className='mb-7'>
        <SectionTitle>Order Status</SectionTitle>
        <ul className='space-y-2.5'>
          {statusOptions.map((opt) => {
            const checked = isStatusChecked(opt.value)
            const disabled = opt.count === 0 && opt.value !== 'all'
            const highlight = checked && opt.value !== 'all'
            return (
              <li key={opt.value}>
                <label
                  className={`flex items-center justify-between gap-3 ${
                    disabled ? 'cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  <span className='flex items-center gap-3'>
                    <input
                      type='checkbox'
                      className='peer sr-only'
                      checked={checked}
                      disabled={disabled}
                      onChange={() => toggleStatus(opt.value)}
                    />
                    <span
                      className={`flex h-4.5 w-4.5 items-center justify-center rounded-[3px] border peer-focus-visible:ring-2 peer-focus-visible:ring-offset-1 ${
                        disabled ? 'border-gray-300' : 'border-gray-500'
                      }`}
                      style={
                        checked
                          ? {
                              backgroundColor: 'var(--primary-color)',
                              borderColor: 'var(--primary-color)',
                            }
                          : undefined
                      }
                    >
                      {checked && (
                        <Check size={12} strokeWidth={3} className='text-(--on-primary)' />
                      )}
                    </span>
                    <span
                      className={`text-[14px] ${
                        disabled
                          ? 'text-gray-400'
                          : highlight
                            ? 'font-semibold text-gray-900'
                            : 'text-gray-800'
                      }`}
                    >
                      {opt.label}
                    </span>
                  </span>
                  {highlight ? (
                    <span
                      className='min-w-6 rounded-full px-2 py-0.5 text-center text-[11px] font-medium'
                      style={{
                        backgroundColor: 'var(--primary-soft)',
                        color: 'var(--primary-text)',
                      }}
                    >
                      {opt.count}
                    </span>
                  ) : (
                    <span
                      className={`text-[12px] ${
                        disabled ? 'text-gray-300' : 'text-gray-500'
                      }`}
                    >
                      {opt.count}
                    </span>
                  )}
                </label>
              </li>
            )
          })}
        </ul>
      </section>

      {/* Order timeline */}
      <section>
        <SectionTitle>Order Timeline</SectionTitle>
        <ul className='space-y-1'>
          {timelineOptions.map((opt) => {
            const active = selectedTimeline === opt.value
            return (
              <li key={opt.value}>
                <button
                  type='button'
                  aria-pressed={active}
                  onClick={() => onTimelineChange(active ? null : opt.value)}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-[13px] cursor-pointer transition-colors ${
                    active
                      ? 'bg-gray-100 font-semibold'
                      : 'text-gray-800 hover:bg-gray-50'
                  }`}
                  style={active ? { color: 'var(--primary-text)' } : undefined}
                >
                  <span className='flex items-center gap-2'>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${active ? '' : 'invisible'}`}
                      style={{ backgroundColor: 'var(--primary-color)' }}
                    />
                    {opt.label}
                  </span>
                  <span className={active ? '' : 'text-gray-600'}>
                    {opt.count}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    </aside>
  )
}

export default OrderFilterSidebar
