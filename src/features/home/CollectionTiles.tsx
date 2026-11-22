import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { CollectionTile } from '../../store/data/homeSections'

const CollectionTiles: React.FC<{ tiles: CollectionTile[] }> = ({ tiles }) => (
  <section aria-label='Shop by collection'>
    <ul className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
      {tiles.map((tile) => {
        const dark = tile.tone === 'dark'
        const [line1, ...rest] = tile.title.split('\n')
        return (
          <li key={tile.id}>
            <Link
              to={tile.href}
              className={`group relative flex h-44 overflow-hidden rounded-xl shadow-sm md:h-48 ${
                dark ? 'bg-[#2b2522]' : 'bg-[#efe4d7]'
              }`}
            >
              {/* Dark tiles: photo on the right half. Light tile: full-bleed flat lay. */}
              <img
                src={tile.imageUrl}
                alt={tile.imageAlt}
                loading='lazy'
                className={`absolute h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  dark ? 'right-0 w-[58%]' : 'inset-0 w-full'
                }`}
              />
              <div
                className={`absolute inset-0 ${
                  dark
                    ? 'bg-linear-to-r from-[#2b2522] from-40% via-[#2b2522]/80 via-50% to-transparent to-70%'
                    : 'bg-linear-to-t from-[#efe4d7] from-15% via-[#efe4d7]/70 via-40% to-transparent to-75%'
                }`}
              />

              <div
                className={`relative flex flex-col p-6 ${
                  dark ? 'justify-center' : 'justify-end'
                }`}
              >
                <h3
                  className={`font-editorial text-[26px] leading-[1.05] ${
                    dark ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {line1}
                  {rest.map((line) => (
                    <span key={line} className='block'>
                      {line}
                    </span>
                  ))}
                </h3>
                <span
                  className={`mt-4 inline-flex items-center gap-2 text-[13px] font-semibold ${
                    dark ? 'text-white/90' : 'text-gray-800'
                  }`}
                >
                  Shop Now
                  <ArrowRight
                    size={14}
                    className='transition-transform group-hover:translate-x-1'
                  />
                </span>
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  </section>
)

export default CollectionTiles
