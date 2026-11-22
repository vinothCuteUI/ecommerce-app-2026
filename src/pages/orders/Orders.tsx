import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ReceiptText, Search } from 'lucide-react'
import OrderList from '../../features/product/order/OrdersList'
import type { OrderStatusFilter, OrderTimelineFilter } from '../../types/orderFilters'
import { db } from '../../store/data/mockDb'

const BREADCRUMBS: { label: string; to?: string }[] = [
  { label: 'Home', to: '/' },
  { label: 'My Account' },
  { label: 'My Orders' },
]

const Orders = () => {
  const [search, setSearch] = useState('')
  const [statuses, setStatuses] = useState<OrderStatusFilter[]>(['all'])
  const [timeline, setTimeline] = useState<OrderTimelineFilter | null>(null)

  const clearAll = () => {
    setSearch('')
    setStatuses(['all'])
    setTimeline(null)
  }

  const totalOrders = db.orders.length

  return (
    <div className='max-w-7xl mx-auto px-4 py-6'>
      {/* Header */}
      <header className='mb-8'>
        <nav aria-label='Breadcrumb'>
          <ol className='flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-wider uppercase'>
            {BREADCRUMBS.map((crumb, i) => {
              const isLast = i === BREADCRUMBS.length - 1
              return (
                <li key={crumb.label} className='flex items-center gap-2'>
                  {isLast ? (
                    <span aria-current='page' style={{ color: 'var(--primary-color)' }}>
                      {crumb.label}
                    </span>
                  ) : crumb.to ? (
                    <Link to={crumb.to} className='text-gray-500 hover:text-gray-900'>
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className='text-gray-500'>{crumb.label}</span>
                  )}
                  {!isLast && <span className='text-gray-400 text-[10px]'>/</span>}
                </li>
              )
            })}
          </ol>
        </nav>

        <div className='mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between'>
          <div>
            <div className='flex flex-wrap items-center gap-4'>
              <h1 className='text-3xl md:text-4xl font-bold tracking-tight text-gray-900 uppercase'>
                My Orders
              </h1>
              <span className='rounded-full bg-gray-100 px-4 py-1.5 text-[11px] font-semibold tracking-wider text-gray-600 uppercase'>
                {totalOrders} {totalOrders === 1 ? 'Order' : 'Orders'} Placed
              </span>
            </div>
            <p className='mt-3 text-[13px] text-gray-500'>
              Track real-time consignments, review bespoke tailoring items, and manage atelier order receipts.
            </p>
          </div>

          <div className='flex flex-col gap-3 sm:flex-row sm:items-center'>
            <label className='flex items-center gap-3 rounded-md border border-gray-400 bg-white px-4 py-2.5 sm:w-80 focus-within:border-(--primary-color)'>
              <Search size={16} className='shrink-0 text-gray-600' />
              <input
                type='search'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder='Search by product, brand, or #VV ID...'
                aria-label='Search orders'
                className='w-full bg-transparent text-[13px] text-gray-800 placeholder:text-gray-500 outline-none'
              />
            </label>
            <button
              type='button'
              className='flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-[12px] font-bold tracking-wider text-gray-900 uppercase shadow-sm cursor-pointer hover:bg-gray-50'
            >
              <ReceiptText size={16} />
              Download Invoices
            </button>
          </div>
        </div>
      </header>

      <OrderList
        search={search}
        onSearchChange={setSearch}
        statuses={statuses}
        onStatusesChange={setStatuses}
        timeline={timeline}
        onTimelineChange={setTimeline}
        onClearAll={clearAll}
      />
    </div>
  )
}

export default Orders
