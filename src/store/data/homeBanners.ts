export interface HomeBanner {
  id: string
  imageUrl: string
  imageAlt: string
  /** Small uppercase label above the title, e.g. "Featured Collection" */
  eyebrow?: string
  /** Big serif headline. Use "\n" to force a line break. */
  title: string
  subtitle?: string
  ctaLabel?: string
  /** In-app route for the CTA and the slide image */
  href: string
}

/** Wide Pexels crop for the hero. The slider fades the left side to white, so text stays readable. */
const hero = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1920&h=640`

// Dummy data — replace with your CMS / banners API response.
export const homeBanners: HomeBanner[] = [
  {
    id: 'b1',
    imageUrl: hero(4641825),
    imageAlt: 'Soft neutral knitwear hanging on white hangers',
    eyebrow: 'Featured Collection',
    title: 'Timeless\nFashion',
    subtitle: 'Classic styles. Modern vibes.',
    href: '/product-list',
  },
  {
    id: 'b2',
    imageUrl: hero(31318437),
    imageAlt: "Modern men's clothing store with shirts and jackets on racks",
    eyebrow: "Men's Edit",
    title: 'Everyday\nEssentials',
    subtitle: 'Shirts, tees and layers from Rs. 399.',
    href: '/product-list',
  },
  {
    id: 'b3',
    imageUrl: hero(19294576),
    imageAlt: 'Wall display of sneakers in a store',
    eyebrow: 'Sneaker Drop',
    title: 'Step Into\nStyle',
    subtitle: 'Sports & casual shoes. Min. 30% off.',
    href: '/product-list',
  },
  {
    id: 'b4',
    imageUrl: hero(4109797),
    imageAlt: 'Stack of folded blue denim jeans',
    eyebrow: 'Denim Days',
    title: 'Built in\nBlue',
    subtitle: 'Jeans & jackets. Up to 50% off.',
    href: '/product-list',
  },
  {
    id: 'b5',
    imageUrl: hero(1884584),
    imageAlt: 'Black and white photo of shirts on a boutique rail',
    eyebrow: 'Monochrome',
    title: 'Black &\nWhite',
    subtitle: 'Clean lines. Zero effort.',
    href: '/product-list',
  },
  {
    id: 'b6',
    imageUrl: hero(5864266),
    imageAlt: 'Full rail of shirts and knitwear in neutral tones',
    eyebrow: 'New Season',
    title: 'Fresh\nArrivals',
    subtitle: 'Just landed. Shop the newest drops.',
    href: '/product-list',
  },
]
