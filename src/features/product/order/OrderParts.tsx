import React from 'react'
import { Check } from 'lucide-react'
import type { OrderItem, SupportLink } from '../../../types/orderTypes'
import { formatINR } from '../../../utils/common'

export const CRIMSON = '#b3003c'
export const TEAL = '#0d9488'
export const CARD_BG = '#f3f3f5'

export const MetaBlock: React.FC<{
  label: string
  value: string
  valueColor?: string
}> = ({ label, value, valueColor }) => (
  <div className='flex items-center gap-2'>
    <p className='text-[10px] font-semibold tracking-wider text-gray-500 uppercase'>
      {label}
    </p>
    <p
      className='text-[10px] font-semibold m-0'
      style={{ color: valueColor ?? '#4b5563' }}
    >
      {value}
    </p>
  </div>
)

export const StatusPill: React.FC<{
  variant: 'transit' | 'delivered'
  children: React.ReactNode
}> = ({ variant, children }) =>
  variant === 'transit' ? (
    <span
      className='inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-wider uppercase'
      style={{ backgroundColor: '#fde4ea', color: "var(--primary-color)" }}
    >
      <span
        className='w-1.5 h-1.5 rounded-full'
        style={{ backgroundColor: "var(--primary-color)" }}
      />
      {children}
    </span>
  ) : (
    <span
      className='inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-wider uppercase'
      style={{ backgroundColor: '#86f0a8', color: '#0b5d2e' }}
    >
      <span className='w-3.5 h-3.5 rounded-full border border-current flex items-center justify-center'>
        <Check size={9} strokeWidth={3} />
      </span>
      {children}
    </span>
  )

export const ItemStatusChip: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <span className='rounded bg-gray-200 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-gray-600 uppercase'>
    {children}
  </span>
)

/** Image + brand + title + attributes + price. `extra` renders beside the price. */
export const OrderItemInfo: React.FC<{
  item: OrderItem
  extra?: React.ReactNode
}> = ({ item, extra }) => (

  <div className='flex gap-4 min-w-0'>

    <img
      src={item.imageUrl}
      alt={item.title}
      className='w-13.5 h-16.5 object-cover rounded-sm bg-gray-100 shrink-0'
    />
    <div className='min-w-0'>
      <p
        className='text-[10px] font-bold tracking-wider uppercase'
        style={{ color: "var(--primary-color)" }}
      >
        {item.brand}
      </p>
      <h4 className='text-base font-semibold text-gray-900 leading-snug mt-0.5'>
        {item.title}
      </h4>
       <div className='flex flex-wrap gap-x-10 gap-y-3'>
          <MetaBlock label='Order Identifier' value={item.orderId} />
          <MetaBlock
            label='Estimated Delivery'
            value={item.estimatedDelivery || item.deliveredOn || 'N/A'}
            valueColor={CRIMSON}
          />
        </div>
      <p className='text-[11px] text-gray-500 mt-0.5'>
        {item.attributes.join(' • ')}
      </p>
      <div className='flex items-center gap-2 mt-1.5 flex-wrap'>
        <span className='text-sm font-bold text-gray-900'>
          {formatINR(item.price)}
        </span>
        {extra}
      </div>
    </div>
  </div>
)

export const SupportLinks: React.FC<{
  links: SupportLink[]
  onClick?: (label: string) => void
}> = ({ links, onClick }) => (
  <div className='flex items-center gap-2 text-[10px] font-bold tracking-wider uppercase'>
    {links.map((link, index) => (
      <React.Fragment key={link.label}>
        {index > 0 && <span className='w-1 h-1 rounded-full bg-gray-300' />}
        <button
          type='button'
          onClick={() => onClick?.(link.label)}
          className={
            link.emphasis ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'
          }
        >
          {link.label}
        </button>
      </React.Fragment>
    ))}
  </div>
)
