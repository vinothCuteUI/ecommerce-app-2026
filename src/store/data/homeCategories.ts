import { pexelsImage } from './productImages'

export interface HomeCategory {
  id: string
  name: string
  /** Offer line under the name, e.g. "Flat 50% Off" */
  offer: string
  imageUrl: string
  imageAlt: string
  /** In-app route */
  href: string
}

// Dummy data — replace with your categories API response.
export const homeCategories: HomeCategory[] = [
  {
    id: 'activewear',
    name: 'Activewear',
    offer: 'Fitness Collection',
    imageUrl: pexelsImage(11187436, 400, 460),
    imageAlt: 'Runner in a tank top and shorts on a park trail',
    href: '/product-list',
  },
  {
    id: 'jackets',
    name: 'Jackets',
    offer: 'Flat 50% Off',
    imageUrl: pexelsImage(9466721, 400, 460),
    imageAlt: 'Man in a rust-brown jacket over a black tee',
    href: '/product-list',
  },
  {
    id: 'casual',
    name: 'Casual Wear',
    offer: '40-70% Off',
    imageUrl: pexelsImage(19402530, 400, 460),
    imageAlt: 'Man in a relaxed tee and cargo pants',
    href: '/product-list',
  },
  {
    id: 'denim',
    name: 'Denim',
    offer: 'Up To 60% Off',
    imageUrl: pexelsImage(6968739, 400, 460),
    imageAlt: 'Man in a washed denim jacket',
    href: '/product-list',
  },
  {
    id: 'gym',
    name: 'Gym & Training',
    offer: '30-70% Off',
    imageUrl: pexelsImage(4164756, 400, 460),
    imageAlt: 'Man training with dumbbells in a gym',
    href: '/product-list',
  },
]
