import React, { useState } from 'react'
import { ArrowRight, CheckCheck, FileText, MessageSquare, Star } from 'lucide-react'
import type { OrderItem } from '../../../types/orderTypes'
import {
  CARD_BG,
  TEAL,
  MetaBlock,
  StatusPill,
  OrderItemInfo,
} from './OrderParts'
import Button from '../../../components/common/Button'
import { formatOrderId } from '../../../utils/format'

interface DeliveredOrderCardProps {
  order: OrderItem[]
  onViewDetails?: (orderId: string) => void
  onDownloadInvoice?: (orderId: string) => void
  onRateReview?: (orderId: string) => void
  onRate?: (orderId: string, itemId: string, rating: number) => void
}

const RatingInput: React.FC<{
  value: number
  onChange: (rating: number) => void
}> = ({ value, onChange }) => (
  <div className='inline-flex items-center gap-2 rounded bg-gray-100 px-3 py-2 shrink-0'>
    <span className='text-[10px] font-bold tracking-wider text-gray-500 uppercase'>
      Your rating:
    </span>
    <div className='flex items-center gap-0.5'>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type='button'
          onClick={() => onChange(n)}
          aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
          aria-pressed={n <= value}
        >
          <Star
            size={16}
            style={{ color: n <= value ? 'var(--primary-color)' : '#d1d5db' }}
          />
        </button>
      ))}
    </div>
  </div>
)

const footerLinkClasses =
  'inline-flex items-center gap-2 text-[11px] font-bold tracking-wider text-gray-500 uppercase hover:text-gray-700'

const DeliveredOrderCard: React.FC<DeliveredOrderCardProps> = ({
  order,
  onViewDetails,
  onDownloadInvoice,
  onRateReview,
  onRate,
}) => {
  const [ratings, setRatings] = useState<Record<string, number>>(() =>
    Object.fromEntries(order.map((i) => [i.id, i.rating ?? 0]))
  )

  // One card per order: every item in `order` belongs to the same order.
  const first = order[0]
  if (!first) return null
  const orderId = first.orderId ?? ''

  const handleRate = (itemId: string, rating: number) => {
    setRatings((prev) => ({ ...prev, [itemId]: rating }))
    onRate?.(orderId, itemId, rating)
  }

  return (
    <article
      className='rounded-lg overflow-hidden'
      style={{ backgroundColor: CARD_BG }}
    >
      <header className='flex flex-wrap items-start justify-between gap-4 px-6 py-4'>
        <div className='flex flex-wrap gap-x-10 gap-y-3'>
          <MetaBlock label='Order Identifier' value={orderId ? formatOrderId(orderId) : 'N/A'} />
          <MetaBlock
            label='Delivered On'
            value={first.deliveredOn ?? 'N/A'}
            valueColor={TEAL}
          />
        </div>
        <StatusPill variant='delivered'>Delivered</StatusPill>
      </header>

      <div className='mx-2 rounded-lg bg-white divide-y divide-gray-100'>
        {order.map((item) => (
          <div
            key={item.id}
            className='flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 py-4'
          >
            <OrderItemInfo
              item={item}
              extra={
                item.deliveredNote && (
                  <span
                    className='inline-flex items-center gap-1 text-[11px] font-medium'
                    style={{ color: TEAL }}
                  >
                    <CheckCheck size={12} />
                    {item.deliveredNote}
                  </span>
                )
              }
            />
            <RatingInput
              value={ratings[item.id] ?? 0}
              onChange={(rating) => handleRate(item.id, rating)}
            />
          </div>
        ))}
      </div>

      <footer className='flex flex-wrap items-center justify-between gap-4 px-6 py-4'>
        <div className='flex flex-wrap items-center gap-6'>
          <button
            type='button'
            onClick={() => onDownloadInvoice?.(orderId)}
            className={footerLinkClasses}
          >
            <FileText size={14} />
            Download invoice
          </button>
          <button
            type='button'
            onClick={() => onRateReview?.(orderId)}
            className={footerLinkClasses}
          >
            <MessageSquare size={14} />
            Rate &amp; review
          </button>
        </div>
        <Button
          iconAfter={<ArrowRight size={14} />}
          style={{ backgroundColor: 'var(--primary-color)', fontSize: 12 }}
          onClick={() => onViewDetails?.(orderId)}
        >
          View order details
        </Button>
      </footer>
    </article>
  )
}

export default DeliveredOrderCard
