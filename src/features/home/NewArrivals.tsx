import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart } from 'lucide-react'
import type { NewArrival } from '../../store/data/homeSections'
import { formatINR } from '../../utils/format'

const ArrivalCard: React.FC<{
  item: NewArrival
  wishlisted: boolean
  onToggleWishlist: () => void
}> = ({ item, wishlisted, onToggleWishlist }) => {
  const [selected, setSelected] = useState(0)

  return (
    <article className='group h-full rounded-xl bg-white p-2.5 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md'>
      <div className='relative overflow-hidden rounded-lg bg-gray-100'>
        <Link to={item.href} aria-label={item.name}>
          <img
            src={item.imageUrl}
            alt={item.imageAlt}
            loading='lazy'
            className='aspect-[5/4] w-full object-cover transition-transform duration-500 group-hover:scale-105'
            style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
          />
        </Link>
        <button
          type='button'
          onClick={onToggleWishlist}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? `Remove ${item.name} from wishlist` : `Add ${item.name} to wishlist`}
          className='absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm cursor-pointer transition-colors hover:bg-white'
        >
          <Heart
            size={16}
            className={wishlisted ? 'text-(--primary-color)' : 'text-gray-800'}
            fill={wishlisted ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className='px-1.5 pt-3 pb-1.5'>
        <Link to={item.href} className='block text-[13px] text-gray-700 hover:text-gray-950'>
          {item.name}
        </Link>
        <p className='mt-0.5 text-[14px] font-bold text-gray-950'>{formatINR(item.price)}</p>

        <div className='mt-3 flex gap-2' role='radiogroup' aria-label={`${item.name} colour`}>
          {item.colors.map((color, i) => (
            <button
              key={color.name}
              type='button'
              role='radio'
              aria-checked={selected === i}
              aria-label={color.name}
              title={color.name}
              onClick={() => setSelected(i)}
              className={`h-4.5 w-4.5 rounded-full border border-black/10 cursor-pointer transition-shadow ${
                selected === i ? 'ring-2 ring-gray-900 ring-offset-2' : 'hover:ring-1 hover:ring-gray-400 hover:ring-offset-1'
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </div>
    </article>
  )
}

interface NewArrivalsProps {
  items: NewArrival[]
  eyebrow?: string
  title?: string
  viewAllHref?: string
}

const NewArrivals: React.FC<NewArrivalsProps> = ({
  items,
  eyebrow = 'New Arrivals',
  title = 'Latest Styles, Just for You',
  viewAllHref = '/product-list',
}) => {
  // TODO: wire to the real wishlist store once it exists.
  const [wishlist, setWishlist] = useState<Set<string>>(new Set())

  const toggle = (id: string) =>
    setWishlist((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  if (items.length === 0) return null

  return (
    <section>
      <div className='flex items-end justify-between gap-4'>
        <div>
          <p className='text-eyebrow text-gray-900'>
            {eyebrow}
          </p>
          <h2 className='mt-2 text-section-title text-gray-950'>{title}</h2>
        </div>
        <Link
          to={viewAllHref}
          className='group inline-flex shrink-0 items-center gap-1.5 border-b border-[#b3735a] pb-1 text-[13px] font-semibold text-gray-900'
        >
          View All
          <ArrowRight size={14} className='transition-transform group-hover:translate-x-0.5' />
        </Link>
      </div>

      <ul className='mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6'>
        {items.map((item) => (
          <li key={item.id}>
            <ArrivalCard
              item={item}
              wishlisted={wishlist.has(item.id)}
              onToggleWishlist={() => toggle(item.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default NewArrivals
