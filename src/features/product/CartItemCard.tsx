import React from 'react'
import { X, RotateCcw, Check, Info, ChevronDown } from 'lucide-react'
import { formatINR } from '../../utils/format'
import type { CartItem } from '../../types/product'

const ACCENT = 'var(--primary-color)'
const TEAL = '#0d9488'



interface CartItemCardProps {
  item: CartItem
  onToggleSelect: (id: string) => void
  onChangeSize: (id: string, size: string) => void
  onChangeQty: (id: string, qty: number) => void
  onRemove: (id: string) => void
}

/** Grey chip that wraps a native <select> so it stays keyboard/screen-reader friendly. */
const ChipSelect: React.FC<{
  label: string
  value: string | number
  options: (string | number)[]
  onChange: (value: string) => void
}> = ({ label, value, options, onChange }) => (
  <label className='relative inline-flex items-center gap-1 bg-gray-100 rounded px-2 py-1 text-xs font-semibold text-gray-800 cursor-pointer'>
    <span>{label}:</span>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className='appearance-none bg-transparent pr-3.5 font-semibold focus:outline-none cursor-pointer'
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    <ChevronDown size={12} className='absolute right-1.5 pointer-events-none' />
  </label>
)

const CartItemCard: React.FC<CartItemCardProps> = ({
  item,
  onToggleSelect,
  onChangeSize,
  onChangeQty,
  onRemove,
}) => {
  const qtyOptions = Array.from({ length: item.maxQty ?? 10 }, (_, i) => i + 1)
  const saving = item.mrp - item.price

  return (
    <div className='relative flex gap-4 border border-gray-200 rounded-md p-1.5 pr-10 bg-white'>
      {/* Image + select checkbox */}
      <div className='relative w-[100px] shrink-0'>
        <img
          src={item.imageUrl}
          alt={`${item.brand} ${item.title}`}
          className='w-full h-[132px] object-cover rounded-sm'
        />
        <input
          type='checkbox'
          checked={item.selected}
          onChange={() => onToggleSelect(item.id)}
          aria-label={`Select ${item.title}`}
          className='absolute top-1 left-1 w-4 h-4 cursor-pointer'
          style={{ accentColor: ACCENT }}
        />
      </div>

      {/* Details */}
      <div className='flex-1 min-w-0 py-1'>
        <h3 className='text-sm font-semibold text-gray-900 leading-tight'>
          {item.brand}
        </h3>
        <p className='text-sm text-gray-500 leading-tight mt-1'>{item.title}</p>
        <p className='text-[11px] text-gray-400 uppercase mt-1'>
          Sold by: {item.soldBy}
        </p>

        <div className='flex items-center gap-2 mt-3 flex-wrap'>
          <ChipSelect
            label='Size'
            value={item.size}
            options={item.availableSizes}
            onChange={(size) => onChangeSize(item.id, size)}
          />
          <ChipSelect
            label='Qty'
            value={item.qty}
            options={qtyOptions}
            onChange={(qty) => onChangeQty(item.id, Number(qty))}
          />
        </div>

        <div className='flex items-center gap-2 mt-3 flex-wrap'>
          <span className='text-sm font-semibold text-gray-900'>
            {formatINR(item.price)}
          </span>
          {saving > 0 && (
            <>
              <span className='text-xs text-gray-400 line-through'>
                {formatINR(item.mrp)}
              </span>
              <span className='inline-flex items-center gap-0.5 text-xs font-medium text-orange-500'>
                {formatINR(saving)} OFF
                <Info size={10} className='text-gray-400' />
              </span>
            </>
          )}
        </div>

        <p className='flex items-center gap-1.5 text-xs text-gray-600 mt-3'>
          <RotateCcw size={13} className='text-gray-500 shrink-0' />
          <span>
            <span className='font-semibold'>{item.returnDays} days</span> return
            available
          </span>
        </p>
        <p className='flex items-center gap-1.5 text-xs text-gray-600 mt-1.5'>
          <Check size={13} className='shrink-0' style={{ color: TEAL }} />
          <span>
            Delivery between{' '}
            <span className='font-semibold'>{item.deliveryRange}</span>
          </span>
        </p>
      </div>

      <button
        type='button'
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.title}`}
        className='absolute top-2 right-3 text-gray-700 hover:text-gray-900'
      >
        <X size={18} />
      </button>
    </div>
  )
}

export default CartItemCard
