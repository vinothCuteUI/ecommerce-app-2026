import React, { useMemo } from 'react'
import InTransitOrderCard from './InTransitOrderCard'
import DeliveredOrderCard from './DeliveredOrderCard'
import OrderFilterSidebar from './OrderFilterSidebar'
import type { OrderStatusFilter, OrderTimelineFilter } from '../../../types/orderFilters'
import { useNavigate } from 'react-router-dom'
import { db } from '../../../store/data/mockDb'
import { indexById, selectOrderItems } from '../../../utils/selectors'
import { filterOrders } from '../../../utils/orderFilters'
import type { FilterableOrderItem } from '../../../utils/orderFilters'

const productsById = indexById(db.products)

/** Every order item paired with its order's stored ISO date, so the timeline filter can use real dates. */
const allRows: FilterableOrderItem[] = db.orders.flatMap((order) =>
  selectOrderItems([order], productsById).map((item) => ({
    item,
    placedOnIso: order.placedOn,
  }))
)

export interface OrderListProps {
  search: string
  onSearchChange: (value: string) => void
  statuses: OrderStatusFilter[]
  onStatusesChange: (value: OrderStatusFilter[]) => void
  timeline: OrderTimelineFilter | null
  onTimelineChange: (value: OrderTimelineFilter | null) => void
  onClearAll: () => void
}

const OrderList: React.FC<OrderListProps> = ({
  search,
  onSearchChange,
  statuses,
  onStatusesChange,
  timeline,
  onTimelineChange,
  onClearAll,
}) => {
  const navigate = useNavigate()

  const { items, statusOptions, timelineOptions } = useMemo(
    () => filterOrders(allRows, { search, statuses, timeline }),
    [search, statuses, timeline]
  )

  const inTransit = items.filter((i) => i.status === 'in_transit')
  const delivered = items.filter((i) => i.status === 'delivered')

  return (
    <div className='flex gap-6'>
      {/* Desktop sidebar */}
      <div className='hidden lg:block w-72 shrink-0'>
        <div className='sticky top-4'>
          <OrderFilterSidebar
            search={search}
            onSearchChange={onSearchChange}
            selectedStatuses={statuses}
            onStatusesChange={onStatusesChange}
            selectedTimeline={timeline}
            onTimelineChange={onTimelineChange}
            onClearAll={onClearAll}
            statusOptions={statusOptions}
            timelineOptions={timelineOptions}
          />
        </div>
      </div>

      {/* Orders */}
      <div className='flex-1 min-w-0 space-y-6'>
        {inTransit.length > 0 && (
          <InTransitOrderCard
            order={inTransit}
            onTrack={(_itemId, orderId) => navigate(`/order-tracking/${orderId}`)}
          />
        )}
        {delivered.length > 0 && <DeliveredOrderCard order={delivered} />}

        {items.length === 0 && (
          <div className='rounded-2xl bg-white p-10 text-center shadow-sm'>
            <p className='text-[15px] font-semibold text-gray-900'>
              No orders match your filters
            </p>
            <p className='mt-1 text-[13px] text-gray-500'>
              Try a different search or clear the filters.
            </p>
            <button
              type='button'
              onClick={onClearAll}
              className='mt-4 text-[12px] font-bold tracking-wider uppercase cursor-pointer hover:opacity-80'
              style={{ color: 'var(--primary-color)' }}
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderList
