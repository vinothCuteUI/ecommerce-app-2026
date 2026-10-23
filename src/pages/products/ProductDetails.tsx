import React, { useState } from 'react'
import { Heart, ShoppingBag, Truck, ShieldCheck, RotateCcw, Tag, ChevronRight } from 'lucide-react'
import RatingPill from '../../components/product/RatingPill'
import Button from '../../components/common/Button'
import type { ProductCardProps } from '../../types/product'
import Breadcrumb from '../../components/common/Breadcrumb'
import Reviews from '../../components/product/Reviews'
import { customerPhotos, ratingBreakdown, reviews } from '../../store/data/product'


interface ProductDetailsProps extends ProductCardProps {
  images?: string[]
  sizes?: string[]
  outOfStockSizes?: string[]
  bestPrice?: number
  couponCode?: string
  couponDiscount?: number
}

const DUMMY_Details: ProductDetailsProps  = {
  brand: 'Roadster',
  title: 'Men Blue Washed Denim Jacket',
  price: 1299,
  currencySymbol: 'Rs.',
  mrp: 2999,
  images: [
    'https://picsum.photos/seed/jacket-1/500/650',
    'https://picsum.photos/seed/jacket-2/500/650',
    'https://picsum.photos/seed/jacket-3/500/650',
    'https://picsum.photos/seed/jacket-4/500/650',
  ],
  sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  outOfStockSizes: [],
  bestPrice: 1099,
  couponCode: 'NEW400',
  couponDiscount: 400,
}

const ProductDetails: React.FC = () => {
  const [productDetail, setProductDetail] = useState<ProductDetailsProps>(DUMMY_Details);
  const {mrp, price, images, sizes, outOfStockSizes, title, brand, currencySymbol, bestPrice, couponCode, couponDiscount} = productDetail
  const discountPercent =
    mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : null

  const [activeImage, setActiveImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [pincode, setPincode] = useState('')
  const [wishlisted, setWishlisted] = useState(false)


  return (
    <div className='w-[90%] mx-auto'>
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Men', href: '/men' },
          { label: 'Clothing', href: '/men/clothing' },
          { label: 'Urban Edge Denim Jacket' },
        ]}
      />

      <div className='flex flex-wrap mx-auto pt-5'>
        {/* Image gallery */}
        <div className='w-full md:w-[55%] flex gap-3'>
          {/* Thumbnails */}
          <div className='flex flex-col gap-2'>
            {images?.map((img, i) => (
              <button
                key={img}
                type='button'
                onClick={() => setActiveImage(i)}
                className='w-16 h-20 rounded overflow-hidden border-2 transition-colors'
                style={{
                  borderColor: activeImage === i ? 'var(--primary-color)' : 'transparent',
                }}
              >
                <img
                  src={img}
                  alt={`${title} thumbnail ${i + 1}`}
                  className='w-full h-full object-cover'
                />
              </button>
            ))}
          </div>

          {/* Main image */}
          <div className='flex-1 bg-gray-50 rounded overflow-hidden h-150'>
            <img
              src={images ? images[activeImage] : ''}
              alt={title}
              className='w-full h-full object-cover object-top'
            />
          </div>
        </div>

        {/* Details */}
        <div className='grow md:w-[45%] pl-8'>
          <h2 className='text-xl font-semibold text-gray-900 leading-tight mb-2 uppercase'>
            {brand}
          </h2>
          <p className='text-sm text-gray-500 leading-tight mb-2'>{title}</p>
          <RatingPill rating={4.4} reviewCount={3000} />

          <div className='border-t border-gray-300 mt-3 pt-3'>
            <div className='flex items-end gap-1.5 flex-wrap'>
              <span className='text-xl font-semibold text-gray-900 leading-none'>
                {currencySymbol} {price}
              </span>
              {mrp && mrp > price && (
                <span className='text-xs text-gray-400 line-through'>
                  {currencySymbol} {mrp}
                </span>
              )}
              {discountPercent !== null && (
                <span className='text-xs font-medium text-orange-500'>
                  ({discountPercent}% OFF)
                </span>
              )}
            </div>
            <p className='text-[10px] text-green-800 mt-1'>inclusive of all taxes</p>
          </div>

          {/* Size selector */}
          <div className='mt-3'>
            <div className='flex items-center justify-between mb-3'>
              <span className='text-xs font-semibold tracking-wide text-gray-900'>
                SELECT SIZE
              </span>
              <Button variant='ghost' iconAfter={<ChevronRight size={12} />}>
                SIZE CHART
              </Button>
            </div>
            <div className='flex gap-2.5 flex-wrap'>
              {sizes?.map((size) => {
                const disabled = outOfStockSizes?.includes(size)
                const selected = selectedSize === size
                return (
                  <button
                    key={size}
                    type='button'
                    disabled={disabled}
                    onClick={() => setSelectedSize(size)}
                    className='min-w-[44px] h-11 px-3 rounded-md border-2 text-sm font-medium flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed bg-white'
                    style={{
                      borderColor: selected ? 'var(--primary-color)' : '#e5e7eb',
                      color: selected ? 'var(--primary-color)' : '#374151',
                    }}
                  >
                    {size}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Action buttons */}
          <div className='flex gap-3 mt-5'>
            <Button variant='primary' className='flex-1 rounded-none' icon={<ShoppingBag size={16} />}>
              Add to Bag
            </Button>
            <Button
              variant='outline'
              className='flex-1 rounded-none'
              onClick={() => setWishlisted((w) => !w)}
              icon={
                <Heart
                  size={16}
                  className={wishlisted ? 'fill-current' : ''}
                  style={{ color: wishlisted ? 'var(--primary-color)' : undefined }}
                />
              }
            >
              Wishlist
            </Button>
          </div>

          {/* Delivery options */}
          <div className='mt-6 pt-4 border-t border-gray-200'>
            <h3 className='flex items-center gap-1.5 text-sm font-semibold text-gray-900 mb-3'>
              <Truck size={15} />
              DELIVERY OPTIONS
            </h3>
            <div className='flex gap-2'>
              <input
                type='text'
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder='Enter pincode'
                maxLength={6}
                className='flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-gray-500'
              />
              <Button variant='ghost'>Check</Button>
            </div>
            <p className='text-xs text-gray-400 mt-2'>
              Please enter PIN code to check delivery time &amp; Pay on Delivery
              Availability
            </p>

            <ul className='mt-4 space-y-2.5'>
              <li className='flex items-center gap-2 text-xs text-gray-600'>
                <ShieldCheck size={14} className='text-gray-400 shrink-0' />
                100% Original Products
              </li>
              <li className='flex items-center gap-2 text-xs text-gray-600'>
                <ShoppingBag size={14} className='text-gray-400 shrink-0' />
                Pay on delivery might be available
              </li>
              <li className='flex items-center gap-2 text-xs text-gray-600'>
                <RotateCcw size={14} className='text-gray-400 shrink-0' />
                Easy 14 days returns and exchanges
              </li>
            </ul>
          </div>

          {/* Best offers */}
          <div className='mt-6 pt-4 border-t border-gray-200'>
            <h3 className='flex items-center gap-1.5 text-sm font-semibold text-gray-900 mb-3'>
              <Tag size={15} style={{ color: 'var(--primary-color)' }} />
              BEST OFFERS
            </h3>
            <div className='border border-dashed border-gray-300 rounded p-3'>
              <p className='text-sm font-medium text-gray-800'>
                Best Price: {currencySymbol} {bestPrice}
              </p>
              <ul className='mt-2 space-y-1 text-xs text-gray-500 list-disc list-inside'>
                <li>Applicable on Orders above {currencySymbol}999 (only on first purchase)</li>
                <li>
                  Coupon Code:{' '}
                  <span className='font-semibold text-gray-700'>{couponCode}</span>
                </li>
                <li>Coupon Discount {currencySymbol}{couponDiscount} off (check cart for final savings)</li>
              </ul>
            </div>
          </div>

          <div>
            <Reviews
              overallRating={4.5}
              verifiedBuyerCount={65}
              ratingBreakdown={ratingBreakdown}
              customerPhotos={customerPhotos}
              reviews={reviews}
            />
          </div>
        </div>
      </div>
    </div>
    
  )
}

export default ProductDetails
