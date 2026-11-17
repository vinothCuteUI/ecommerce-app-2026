import React from 'react'
import InTransitOrderCard from './InTransitOrderCard'
import DeliveredOrderCard from './DeliveredOrderCard'
import { dummyOrdersDelivered, dummyOrdersInTransit } from '../../../store/data/product'
import { useNavigate } from 'react-router-dom'

const OrderList: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className='max-w-7xl mx-auto px-4 py-6'>
      <div className="flex gap-6">
        {/* Desktop sidebar */}
        <div className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-4">
            
          </div>
        </div>

         {/* Product grid */}
        <div className="flex-1 space-y-6">
          <InTransitOrderCard order={dummyOrdersInTransit} onTrack={(itemId, orderId) => navigate(`/order-tracking/${orderId}`)} />
          <DeliveredOrderCard order={dummyOrdersDelivered} />
        </div>
      </div>
    </div>
  )
}

export default OrderList
