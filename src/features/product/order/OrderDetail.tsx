import React from 'react'
import { StatusPill } from './OrderParts'
import type { OrderItem } from '../../../types/orderTypes'


const DUMMY_ORDER_ITEM: OrderItem = {
  id: 'in1-i2',
  orderId: '#VV-8493019482',
  status: 'in_transit',
  estimatedDelivery: '28 Oct 2026',
  placedOn: '27 Oct 2026',
  brand: 'Valor Footwear Lab',
  title: 'Classic Italian Minimalist Sneakers',
  imageUrl: 'https://picsum.photos/seed/white-sneakers/120/150',
  attributes: ['Chalk White', 'Size: EU 42', 'Qty: 1'],
  price: 120,
  statusLabel: 'Dispatched',
  supportLinks: [
    { label: 'Item Support', emphasis: true },
    { label: 'Care Guide' },
  ],
}
const OrderDetail: React.FC = () => {
  const [orderItem, setOrderItem] = React.useState<OrderItem>(DUMMY_ORDER_ITEM)
  const status = orderItem.status === 'in_transit' ? 'transit' : 'delivered';

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="">
            <p
              className='text-[10px] font-bold tracking-wider uppercase mb-2'
              style={{ color: "var(--primary-color)" }}
            >
              order reference <StatusPill variant={status}>{status}</StatusPill>
            </p>
            <h4 className='text-xl font-semibold text-gray-900 mb-2 uppercase'>
             Order {orderItem.orderId}
            </h4>
              <p className='text-[11px] text-gray-500 mt-0.5'>
                Placed On: <span className='text-gray-900 font-bold'>{orderItem.placedOn}</span> <span className='mx-2 text-(--primary-color)'>•</span> Est. Arrival: <span className='text-gray-900 font-bold'>{orderItem.estimatedDelivery}</span>
                
              </p>
        </div>
      
    </div>
  )
}

export default OrderDetail
