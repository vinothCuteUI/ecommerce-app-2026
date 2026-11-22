import React from 'react'
import { Bike } from 'lucide-react'
import type { CourierExecutive, ShippingAddress } from '../../../types/orderTypes'

interface DeliveryDestinationProps {
  address: ShippingAddress
  /** Omit for delivered orders / before a courier is assigned */
  courier?: CourierExecutive
  className?: string
}

/** "•••• 8190" style mask: never show the full courier id. */
const maskId = (id: string) => `••• ${id.slice(-4)}`

const DeliveryDestination: React.FC<DeliveryDestinationProps> = ({
  address,
  courier,
  className = '',
}) => (
  <section
    className={`rounded-xl border border-gray-200 bg-white p-5 shadow-sm ${className}`}
  >
    <div className='flex items-center justify-between border-b border-gray-100 pb-3'>
      <h4 className='text-[11px] font-bold tracking-wider text-gray-500 uppercase'>
        Delivery Destination
      </h4>
      {address.label && (
        <span className='rounded-full bg-gray-100 px-3 py-1 text-[11px] font-bold tracking-wide text-gray-900 uppercase'>
          {address.label}
        </span>
      )}
    </div>

    <p className='mt-4 text-base font-bold text-gray-900'>{address.name}</p>

    <address className='mt-3 text-sm not-italic leading-6 text-gray-500'>
      {address.lines.map((line) => (
        <span key={line} className='block'>
          {line}
        </span>
      ))}
    </address>

    {address.phone && (
      <p className='mt-3 text-sm font-semibold text-gray-900'>
        Phone: {address.phone}
      </p>
    )}

    {courier && (
      <div className='mt-4 flex items-center gap-4 rounded-md bg-gray-100 px-4 py-3'>
        <Bike size={22} style={{ color: 'var(--primary-color)' }} aria-hidden />
        <div>
          <p className='text-[10px] font-bold tracking-wider text-gray-500 uppercase'>
            Assigned courier executive
          </p>
          <p className='text-sm font-semibold text-gray-900'>
            {courier.name} (ID: {maskId(courier.id)})
          </p>
        </div>
      </div>
    )}
  </section>
)

export default DeliveryDestination
