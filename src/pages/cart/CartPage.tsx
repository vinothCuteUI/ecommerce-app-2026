import React, { useMemo, useState } from 'react'
import { Tag } from 'lucide-react'
import Button from '../../components/common/Button'
import type { CartItem } from '../../types/product'
import { formatINR } from '../../utils/common'
import CartItemCard from '../../components/product/CartItemCard'

const ACCENT = '#ff3f6c'
const TEAL = '#0d9488'
const PLATFORM_FEE = 23
const DONATION_OPTIONS = [10, 20, 50, 100]

// Dummy data — replace with your cart store / API response.
const dummyItems: CartItem[] = [
  {
    id: 'c1',
    imageUrl: 'https://picsum.photos/seed/leotude-tshirt/200/260',
    brand: 'Leotude',
    title: 'Men Printed T-shirt',
    soldBy: 'LEOTUDE LIFESTYLE PRIVATE LIMITED',
    size: 'XL',
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    qty: 1,
    price: 529,
    mrp: 1099,
    returnDays: 7,
    deliveryRange: '29 Oct - 31 Oct',
    selected: true,
  },
]

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className='text-xs font-semibold tracking-wide text-gray-500 uppercase'>
    {children}
  </h3>
)

const PriceRow: React.FC<{ label: React.ReactNode; value: React.ReactNode }> = ({
  label,
  value,
}) => (
  <div className='flex items-center justify-between text-sm text-gray-700'>
    <span>{label}</span>
    <span>{value}</span>
  </div>
)

interface CartPageProps {
  initialItems?: CartItem[]
  pincode?: string
  onPlaceOrder?: (selectedItems: CartItem[], total: number) => void
}

const CartPage: React.FC<CartPageProps> = ({
  initialItems = dummyItems,
  pincode = '600048',
  onPlaceOrder,
}) => {
  const [items, setItems] = useState<CartItem[]>(initialItems)
  const [donateChecked, setDonateChecked] = useState(false)
  const [donateAmount, setDonateAmount] = useState<number | null>(null)

  const selectedItems = useMemo(() => items.filter((i) => i.selected), [items])
  const allSelected = items.length > 0 && selectedItems.length === items.length

  const summary = useMemo(() => {
    const totalMRP = selectedItems.reduce((sum, i) => sum + i.mrp * i.qty, 0)
    const discountOnMRP = selectedItems.reduce(
      (sum, i) => sum + (i.mrp - i.price) * i.qty,
      0
    )
    const platformFee = selectedItems.length > 0 ? PLATFORM_FEE : 0
    const donation = donateChecked && donateAmount ? donateAmount : 0
    const total = totalMRP - discountOnMRP + platformFee + donation
    return { totalMRP, discountOnMRP, platformFee, donation, total }
  }, [selectedItems, donateChecked, donateAmount])

  const updateItem = (id: string, patch: Partial<CartItem>) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)))

  const removeItems = (ids: string[]) =>
    setItems((prev) => prev.filter((i) => !ids.includes(i.id)))

  const toggleAll = () =>
    setItems((prev) => prev.map((i) => ({ ...i, selected: !allSelected })))

  const removeSelected = () => removeItems(selectedItems.map((i) => i.id))

  // In a real app, push the selected items to your wishlist store first.
  const moveSelectedToWishlist = () => removeSelected()

  const selectDonation = (amount: number) => {
    setDonateAmount((prev) => (prev === amount ? null : amount))
    setDonateChecked(true)
  }

  return (
    <div className='w-[80%] mx-auto pt-6 pb-10 flex flex-col lg:flex-row gap-8'>
      {/* Left: address + items */}
      <div className='grow min-w-0'>
        {/* Delivery address */}
        <div className='flex items-center justify-between rounded-md border border-[#ffe3e0] bg-[#fff5f4] px-5 py-4'>
          <p className='text-sm text-gray-800'>
            Deliver to: <span className='font-semibold'>{pincode}</span>
          </p>
          <Button variant='outline' className=' rounded-none' size='sm'>
             Change address
          </Button>
        </div>

        {/* Select-all bar */}
        <div className='flex items-center justify-between py-4'>
          <label className='flex items-center gap-3 text-sm font-semibold tracking-wide text-gray-900 uppercase cursor-pointer'>
            <input
              type='checkbox'
              checked={allSelected}
              onChange={toggleAll}
              disabled={items.length === 0}
              className='w-4 h-4'
              style={{ accentColor: ACCENT }}
            />
            {selectedItems.length}/{items.length} items selected
          </label>

          <div className='flex items-center text-xs font-bold tracking-wide text-gray-600'>
            <button
              type='button'
              onClick={removeSelected}
              disabled={selectedItems.length === 0}
              className='px-6 hover:text-gray-900 disabled:opacity-40 disabled:cursor-not-allowed'
            >
              REMOVE
            </button>
            <span className='h-8 w-px bg-gray-200' />
            <button
              type='button'
              onClick={moveSelectedToWishlist}
              disabled={selectedItems.length === 0}
              className='px-6 text-center leading-tight hover:text-gray-900 disabled:opacity-40 disabled:cursor-not-allowed'
            >
              MOVE TO
              <br />
              WISHLIST
            </button>
          </div>
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div className='text-center py-16 text-sm text-gray-400 border border-gray-200 rounded-md'>
            Your bag is empty.
          </div>
        ) : (
          <div className='space-y-3'>
            {items.map((item) => (
              <CartItemCard
                key={item.id}
                item={item}
                onToggleSelect={(id) =>
                  updateItem(id, { selected: !item.selected })
                }
                onChangeSize={(id, size) => updateItem(id, { size })}
                onChangeQty={(id, qty) => updateItem(id, { qty })}
                onRemove={(id) => removeItems([id])}
              />
            ))}
          </div>
        )}
      </div>

      {/* Right: coupons, donation, price details */}
      <aside className='lg:w-[34%] shrink-0 lg:border-l border-gray-200 lg:self-start lg:sticky lg:top-4'>
        {/* Coupons */}
        <section className='px-5 py-5 border-b border-gray-200'>
          <SectionTitle>Coupons</SectionTitle>
          <div className='flex items-center justify-between mt-4'>
            <div className='flex items-center gap-2 text-sm font-semibold text-gray-900'>
              <Tag size={16} className='text-gray-700' />
              Apply Coupons
            </div>
            <Button variant='outline' className='rounded-none' size='sm'>Apply</Button>
          </div>
          <p className='text-sm text-gray-600 mt-3'>
            <button
              type='button'
              className='font-semibold'
              style={{ color: ACCENT }}
            >
              Login
            </button>{' '}
            to get upto ₹500 OFF on first order
          </p>
        </section>

        {/* Donation */}
        <section className='px-5 py-5 border-b border-gray-200 hidden'>
          <SectionTitle>Support transformative social work in India</SectionTitle>
          <label className='flex items-center gap-2 mt-4 text-sm font-semibold text-gray-900 cursor-pointer'>
            <input
              type='checkbox'
              checked={donateChecked}
              onChange={(e) => {
                setDonateChecked(e.target.checked)
                if (!e.target.checked) setDonateAmount(null)
              }}
              className='w-4 h-4'
              style={{ accentColor: ACCENT }}
            />
            Donate and make a difference
          </label>
          <div className='flex gap-2 mt-4 flex-wrap'>
            {DONATION_OPTIONS.map((amount) => {
              const active = donateAmount === amount
              return (
                <button
                  key={amount}
                  type='button'
                  aria-pressed={active}
                  onClick={() => selectDonation(amount)}
                  className='rounded-full border bg-white px-4 py-1.5 text-sm font-medium transition-colors'
                  style={{
                    borderColor: active ? ACCENT : '#d1d5db',
                    color: active ? ACCENT : '#374151',
                  }}
                >
                  {formatINR(amount)}
                </button>
              )
            })}
          </div>
          <button
            type='button'
            className='mt-4 text-sm font-semibold'
            style={{ color: ACCENT }}
          >
            Know More
          </button>
        </section>

        {/* Price details */}
        <section className='px-5 py-5'>
          <SectionTitle>
            Price Details ({selectedItems.length}{' '}
            {selectedItems.length === 1 ? 'Item' : 'Items'})
          </SectionTitle>

          <div className='space-y-3 mt-4'>
            <PriceRow label='Total MRP' value={formatINR(summary.totalMRP)} />
            <PriceRow
              label='Discount on MRP'
              value={
                <span style={{ color: TEAL }}>
                  - {formatINR(summary.discountOnMRP)}
                </span>
              }
            />
            <PriceRow
              label='Coupon Discount'
              value={
                <button type='button' style={{ color: ACCENT }}>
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
                    style={{ color: ACCENT }}
                  >
                    Know More
                  </button>
                </>
              }
              value={formatINR(summary.platformFee)}
            />
            {summary.donation > 0 && (
              <PriceRow label='Donation' value={formatINR(summary.donation)} />
            )}
          </div>

          <div className='flex items-center justify-between mt-4 pt-4 border-t border-dashed border-gray-300 text-sm font-semibold text-gray-900'>
            <span>Total Amount</span>
            <span>{formatINR(summary.total)}</span>
          </div>

          <p className='text-xs text-gray-500 mt-5 leading-relaxed'>
            By placing the order, you agree to our{' '}
            <span className='font-semibold' style={{ color: ACCENT }}>
              Terms of Use
            </span>{' '}
            and{' '}
            <span className='font-semibold' style={{ color: ACCENT }}>
              Privacy Policy
            </span>
          </p>

          <Button
            variant='primary'
            fullWidth
            className='mt-3'
            disabled={selectedItems.length === 0}
            onClick={() => onPlaceOrder?.(selectedItems, summary.total)}
          >
            Place Order
          </Button>
        </section>
      </aside>
    </div>
  )
}

export default CartPage
