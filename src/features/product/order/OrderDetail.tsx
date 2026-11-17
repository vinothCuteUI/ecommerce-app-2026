import React from 'react'
import { ItemStatusChip, OrderItemInfo, StatusPill } from './OrderParts'
import type { OrderItem } from '../../../types/orderTypes'
import OrderTracking from './OrderTracking'
import { CircleX, Crosshair } from 'lucide-react'
import Button from '../../../components/common/Button'
import { grayButtonStyle, omitProperties } from '../../../utils/common'
import OrderSupport from './OrderSupport'
import { DEFAULT_SUPPORT_ACTIONS } from '../../../store/data/product'


const DUMMY_ORDER_ITEM: OrderItem = {
  id: 'in1-i2',
  orderId: '#VV-8493019482',
  status: 'in_transit',
  estimatedDelivery: '28 Oct 2026',
  placedOn: '27 Oct 2026',
  brand: 'Valor Footwear Lab',
  title: 'Classic Italian Minimalist Sneakers',
  imageUrl: 'https://picsum.photos/seed/white-sneakers/120/150',
  attributes: ['Color: Chalk White', 'Size: EU 42', 'Qty: 1'],
  price: 120,
  statusLabel: 'Dispatched',
  supportLinks: [
    { label: 'Item Support', emphasis: true },
    { label: 'Care Guide' },
  ],
}

export interface TrackingStep {
  label: string
  /** Small line under the label, e.g. a date */
  caption?: string
}


const OrderDetail: React.FC = () => {
  const [orderItem, setOrderItem] = React.useState<OrderItem>(DUMMY_ORDER_ITEM)
  const status = orderItem.status === 'in_transit' ? 'transit' : 'delivered';
  const filterOrderItem = omitProperties(DUMMY_ORDER_ITEM, ['orderId', 'estimatedDelivery']);

  return (
    <div className="">
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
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

      <div className="flex max-w-7xl mx-auto px-4 py-6">
        <div className="w-[80%]">
          {/* Tracking section */}
          <div className='bg-white border rounded-lg border-gray-200 mb-4 p-5'>
            
            <div className='flex justify-between items-center mb-4 bg-gray-100 p-4'>
              <div>
                <h4 
                className='text-[10px] font-bold tracking-wider uppercase mb-1'
                style={{ color: "var(--primary-color)" }}>Active consignment</h4>
                <h3 className='text-md font-bold text-gray-900 m-0 mb-1'>Express Cargo</h3>
                <p className='text-[11px] text-gray-500 mt-0.5'>
                  Carrier:  <span className='text-gray-900 font-bold'>BlueDart Express</span> <span className='mx-2 text-(--primary-color)'>•</span> AWB: <span className='text-gray-900 font-bold'>#8493014987969</span>
                </p>
              </div>

              {/* <div className='ml-auto flex items-center gap-2'>
                <Check size={16} className='text-green-500' />
                <p className='text-[11px] text-gray-500 mt-0.5'>
                  Delivered on:  <span className='text-gray-900 font-bold'>28 Oct 2026</span>
                </p>
              </div> */}

              <div className='text-right'>
                <h4 className='text-gray-500 text-[10px] uppercase font-bold mb-2' >Estimated Delivery</h4>
                <p className='text-(--primary-color) text-md font-bold m-0'>Mon, Oct 28, 2026 • 10:00 AM</p>
              </div>
              
            </div>

            <OrderTracking />
            
            {/* Order Item Details */}
            <div
                className='flex flex-col md:flex-row md:items-start justify-between gap-4 px-5 py-4 border border-gray-200 rounded-lg mt-5'
              >
                <OrderItemInfo
                  item={filterOrderItem}
                  extra={
                    DUMMY_ORDER_ITEM.statusLabel && (
                      <ItemStatusChip>{DUMMY_ORDER_ITEM.statusLabel}</ItemStatusChip>
                    )
                  }
                />
    
                <div className='flex flex-col items-start md:items-end gap-3 shrink-0'>
                  
                  <div className='flex gap-2'>
                    <Button
                      variant='outline'
                      size='sm'
                      icon={<CircleX size={14} />}
                      style={grayButtonStyle}
                    >
                      Cancel order
                    </Button>
                  </div>
                  
                </div>
              </div>
          </div>

          <div>
            <OrderSupport
                orderId={orderItem.id}
                actions={
                  orderItem.status === 'delivered'
                    ? DEFAULT_SUPPORT_ACTIONS.filter((a) => !['modify-slot', 'cancel-order', 'raise-ticket'].includes(a.id))
                    : DEFAULT_SUPPORT_ACTIONS
                }
              />
          </div>
          
        </div>
      </div>
    </div>
  )
}

export default OrderDetail
