import React from 'react'
import { ChevronRight } from 'lucide-react'


export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
  onNavigate?: (href: string) => void
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, onNavigate }) => {
  return (
    <nav aria-label='Breadcrumb' className=' pt-4'>
      <ol className='flex items-center flex-wrap gap-1.5 text-xs'>
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li key={`${item.label}-${index}`} className='flex items-center gap-1.5'>
              {isLast || !item.href ? (
                <span
                  className={isLast ? 'font-semibold text-gray-900' : 'text-gray-500'}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href}
                  onClick={
                    onNavigate
                      ? (e) => {
                          e.preventDefault()
                          onNavigate(item.href as string)
                        }
                      : undefined
                  }
                  className='text-gray-400 hover:underline hover:text-(--primary-color)'
                >
                  {item.label}
                </a>
              )}

              {!isLast && (
                <ChevronRight size={12} className='shrink-0 text-gray-400' />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumb

// Example usage:
// <Breadcrumb
//   items={[
//     { label: 'Home', href: '/' },
//     { label: 'Men', href: '/men' },
//     { label: 'Clothing', href: '/men/clothing' },
//     { label: 'Urban Edge Denim Jacket' }, // no href -> current page
//   ]}
// />
