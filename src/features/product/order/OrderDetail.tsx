import React from 'react'
import { ItemStatusChip, OrderItemInfo, StatusPill } from './OrderParts'
import type { CourierExecutive, OrderItem, PaymentInfo, ShippingAddress } from '../../../types/orderTypes'
import OrderTracking from './OrderTracking'
import { CircleX } from 'lucide-react'
import Button from '../../../components/common/Button'
import { formatINR, formatOrderId, grayButtonStyle, omitProperties } from '../../../utils/format'
import OrderSupport from './OrderSupport'
import { DEFAULT_SUPPORT_ACTIONS } from '../../../store/data/product'
import { productImage } from '../../../store/data/productImages'
import { PriceRow, SectionTitle } from '../../../components/common/Index'
import { usePriceSummary } from '../../../hooks/custom-hooks/usePriceSummary'
import DeliveryDestination from './DeliveryDestination'
import PaymentInformation from './PaymentInformation'


const DUMMY_ORDER_ITEM: OrderItem = {
  id: 'in1-i2',
  orderId: 'VV-8493019482',              // stored without '#'; display with formatOrderId
  status: 'in_transit',
  estimatedDelivery: '28 Oct 2026',
  placedOn: '27 Oct 2026',
  brand: 'Valor Footwear Lab',
  title: 'Classic Italian Minimalist Sneakers',
  imageUrl: productImage('white-sneakers', 120, 150),
  attributes: ['Color: Chalk White', 'Size: EU 42', 'Qty: 1'],
  price: 120,
  mrp: 249,
  discountOnMRP: 129,
  statusLabel: 'Dispatched',
  supportLinks: [
    { label: 'Item Support', emphasis: true },
    { label: 'Care Guide' },
  ],
  qty: 1,
 
}

// Order-level data (comes from order.payment in the real app).
const DUMMY_PAYMENT: PaymentInfo = {
  status: 'paid',
  badge: 'VISA',
  title: 'Visa ending in 4242',
  subtitle: 'Prepaid Online Payment',
  transactionId: 'TXN-9982014',
  verifiedBy: 'Stripe',
}

// Order-level data. In the real app these come from the Order record
// (order.shippingAddress, order.courier), not from the item.
const DUMMY_ADDRESS: ShippingAddress = {
  name: 'Sophia Martinez',
  lines: [
    'Apt 702, The Regent Pavilion',
    '4th Block, 80 Feet Road, Koramangala',
    'Bengaluru, Karnataka - 560034',
  ],
  phone: '+91 98450 28190',
  label: 'Home',
}

const DUMMY_COURIER: CourierExecutive = { name: 'Ramesh Kumar', id: '48108190' }

// Fees charged on the order. In the real app these come from the Order record
// (order.platformFee / order.shippingFee / order.donation), not from the item.
const DUMMY_ORDER_FEES = { platformFee: 23, shippingFee: 0, donation: 0 }

export interface TrackingStep {
  label: string
  /** Small line under the label, e.g. a date */
  caption?: string
}


const OrderDetail: React.FC = () => {
  const [orderItem] = React.useState<OrderItem>(DUMMY_ORDER_ITEM)
  const status = orderItem.status === 'in_transit' ? 'transit' : 'delivered';
  const filterOrderItem = omitProperties(orderItem, ['orderId', 'estimatedDelivery']);

  // Same hook and formula as the cart page. Takes an array of items.
  const summary = usePriceSummary([orderItem], DUMMY_ORDER_FEES)

  return (
    <div className="">
      <div className="bg-white shadow-md">
        <div className="w-[80%] mx-auto py-6">
            <p
              className='text-[10px] font-bold tracking-wider uppercase mb-2'
              style={{ color: "var(--primary-color)" }}
            >
              order reference <StatusPill variant={status}>{status}</StatusPill>
            </p>
            <h4 className='text-xl font-semibold text-gray-900 mb-2 uppercase'>
             Order {orderItem.orderId && formatOrderId(orderItem.orderId)}
            </h4>
              <p className='text-[11px] text-gray-500 mt-0.5'>
                Placed On: <span className='text-gray-900 font-bold'>{orderItem.placedOn}</span> <span className='mx-2 text-(--primary-color)'>•</span> Est. Arrival: <span className='text-gray-900 font-bold'>{orderItem.estimatedDelivery}</span>
              </p>
        </div>
      </div>

      <div className="w-[80%] mx-auto pt-6 pb-10 flex flex-col lg:flex-row gap-8">
        <div className="grow min-w-0">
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
                    orderItem.statusLabel && (
                      <ItemStatusChip>{orderItem.statusLabel}</ItemStatusChip>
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
                orderId={orderItem.orderId ?? orderItem.id}
                actions={
                  orderItem.status === 'delivered'
                    ? DEFAULT_SUPPORT_ACTIONS.filter((a) => !['modify-slot', 'cancel-order', 'raise-ticket'].includes(a.id))
                    : DEFAULT_SUPPORT_ACTIONS
                }
              />
          </div>
          
        </div>

        <div className="lg:w-[34%] shrink-0 lg:self-start lg:sticky lg:top-4">
          <DeliveryDestination
          className='mb-4'
            address={DUMMY_ADDRESS}                          // name, lines[], phone?, label?
            courier={DUMMY_COURIER}       // optional
          />

          <PaymentInformation className='mb-4' payment={DUMMY_PAYMENT} />


          {/* Price details */}
          <section className='px-5 py-5 border border-gray-200 rounded-lg bg-white shadow-sm'>
            <SectionTitle>
              Price Details ({summary.itemCount}{' '}
              {summary.itemCount === 1 ? 'Item' : 'Items'})
            </SectionTitle>

            <div className='space-y-3 mt-4'>
              <PriceRow label='Total MRP' value={formatINR(summary.totalMRP)} />
              <PriceRow
                label='Discount on MRP'
                value={
                  <span style={{ color: "var(--teal-color)" }}>
                    - {formatINR(summary.discountOnMRP)}
                  </span>
                }
              />
              <PriceRow
                label='Coupon Discount'
                value={
                  <button type='button' style={{ color: "var(--primary-color)" }}>
                    Apply Coupon
                  </button>
                }
              />
              <PriceRow
                label={
                  <>
                    Platform Fee{' '}
                    <button
                      type='button'
                      className='ml-1 font-semibold'
                      style={{ color: "var(--primary-color)" }}
                    >
                      Know More
                    </button>
                  </>
                }
                value={formatINR(summary.platformFee)}
              />
              {summary.shippingFee > 0 && (
                <PriceRow label='Shipping Fee' value={formatINR(summary.shippingFee)} />
              )}
              {summary.donation > 0 && (
                <PriceRow label='Donation' value={formatINR(summary.donation)} />
              )}
            </div>

            <div className='flex items-center justify-between mt-4 pt-4 border-t border-dashed border-gray-300 text-sm font-semibold text-gray-900'>
              <span>Total Amount</span>
              <span>{formatINR(summary.total)}</span>
            </div>

           
          </section>
        </div>
      </div>
    </div>
  )
}

export default OrderDetail
