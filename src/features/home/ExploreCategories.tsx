import React from 'react'
import { Link } from 'react-router-dom'
import type { HomeCategory } from '../../store/data/homeCategories'

interface ExploreCategoriesProps {
  categories: HomeCategory[]
  eyebrow?: string
  title?: string
}

const ExploreCategories: React.FC<ExploreCategoriesProps> = ({
  categories,
  eyebrow = 'Shop by Category',
  title = 'Explore Categories',
}) => {
  if (categories.length === 0) return null

  return (
    <section>
      <p className='text-eyebrow text-gray-900'>{eyebrow}</p>
      <h2 className='mt-2 text-section-title text-gray-950'>{title}</h2>

      <ul className='mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6'>
        {categories.map((cat) => (
          <li key={cat.id}>
            <Link
              to={cat.href}
              className='group block h-full bg-gray-100 p-3 pb-4 text-center transition-shadow hover:shadow-md'
            >
              <div className='overflow-hidden rounded-md shadow-sm'>
                <img
                  src={cat.imageUrl}
                  alt={cat.imageAlt}
                  loading='lazy'
                  className='aspect-[6/7] w-full object-cover transition-transform duration-300 group-hover:scale-105'
                />
              </div>
              <p className='mt-3 font-editorial text-xl text-gray-950'>{cat.name}</p>
              <p className='mt-0.5 text-[13px] text-gray-600'>{cat.offer}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ExploreCategories
