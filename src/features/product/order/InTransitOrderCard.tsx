import React from 'react'
import { ArrowRight, Crosshair } from 'lucide-react'
import type { OrderItem } from '../../../types/orderTypes'
import {
  CARD_BG,
  StatusPill,
  ItemStatusChip,
  OrderItemInfo
} from './OrderParts'
import Button from '../../../components/common/Button'
import { crimsonButtonStyle, grayButtonStyle } from '../../../utils/common'

interface InTransitOrderCardProps {
  order: OrderItem[]
  onTrack?: (orderId: string, itemId: string) => void
  onViewDetails?: (orderId: string) => void
  onSupportLink?: (itemId: string, label: string) => void
}

const InTransitOrderCard: React.FC<InTransitOrderCardProps> = ({
  order,
  onTrack,
  onViewDetails
}) => {
  
  return (
    <article
      className='rounded-lg overflow-hidden'
      style={{ backgroundColor: CARD_BG }}
    >
      <header className='flex flex-wrap items-start justify-between gap-4 px-6 py-4'>
        
        <StatusPill variant='transit'>In Transit</StatusPill>
      </header>

      <div className='mx-2 mb-3 rounded-lg bg-white shadow-sm divide-y divide-gray-100'>
        {order.map((item) => (
          <div
            key={item.id}
            className='flex flex-col md:flex-row md:items-start justify-between gap-4 px-5 py-4'
          >
            <OrderItemInfo
              item={item}
              extra={
                item.statusLabel && (
                  <ItemStatusChip>{item.statusLabel}</ItemStatusChip>
                )
              }
            />

            <div className='flex flex-col items-start md:items-end gap-3 shrink-0'>
             
              <div className='flex gap-2'>
                <Button
                  variant='outline'
                  size='sm'
                  icon={<Crosshair size={14} />}
                  style={grayButtonStyle}
                  onClick={() => onTrack?.(item.id, item.orderId ?? '')}
                >
                  Track package
                </Button>
                <Button
                  size='sm'
                  iconAfter={<ArrowRight size={14} />}
                  style={crimsonButtonStyle}
                  onClick={() => onViewDetails?.(item.id)}
                >
                  View order details
                </Button>
              </div>
             
            </div>
          </div>
        ))}
      </div>
    </article>
  )
}

export default InTransitOrderCard
