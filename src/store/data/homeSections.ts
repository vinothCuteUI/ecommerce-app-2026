import { pexelsImage } from './productImages'

/* ---------- Shop-by-collection tiles ---------- */

export interface CollectionTile {
  id: string
  /** Use "\n" to force a line break */
  title: string
  imageUrl: string
  imageAlt: string
  href: string
  /** 'dark' = charcoal tile with white text, 'light' = beige tile with dark text */
  tone: 'dark' | 'light'
}

export const collectionTiles: CollectionTile[] = [
  {
    id: 'women',
    title: 'Women\nCollection',
    imageUrl: pexelsImage(5491145, 420, 360),
    imageAlt: 'Woman in a beige turtleneck sweater',
    href: '/product-list',
    tone: 'dark',
  },
  {
    id: 'men',
    title: 'Men\nCollection',
    imageUrl: pexelsImage(14691986, 420, 360),
    imageAlt: 'Man in a black leather jacket and sunglasses',
    href: '/product-list',
    tone: 'dark',
  },
  {
    id: 'accessories',
    title: 'Accessories',
    imageUrl: pexelsImage(167703, 640, 360),
    imageAlt: 'Leather bag, sunglasses and watch laid out flat',
    href: '/product-list',
    tone: 'light',
  },
  {
    id: 'footwear',
    title: 'Footwear',
    imageUrl: pexelsImage(10497369, 420, 360),
    imageAlt: 'White sneakers against a dark background',
    href: '/product-list',
    tone: 'dark',
  },
]

/* ---------- New arrivals ---------- */

export interface ColorSwatch {
  name: string
  hex: string
}

export interface NewArrival {
  id: string
  name: string
  price: number
  imageUrl: string
  imageAlt: string
  /** CSS object-position for photos whose subject isn't centred */
  imagePosition?: string
  colors: ColorSwatch[]
  href: string
}

const C = {
  cream: { name: 'Cream', hex: '#e9e1d6' },
  espresso: { name: 'Espresso', hex: '#3b2a22' },
  ivory: { name: 'Ivory', hex: '#f1eee9' },
  taupe: { name: 'Taupe', hex: '#7a6a5c' },
  sand: { name: 'Sand', hex: '#c9a98a' },
  black: { name: 'Black', hex: '#111111' },
  mocha: { name: 'Mocha', hex: '#5a3a31' },
  stone: { name: 'Stone', hex: '#cfc6bb' },
  cocoa: { name: 'Cocoa', hex: '#8a6650' },
  camel: { name: 'Camel', hex: '#d8b49a' },
  rust: { name: 'Rust', hex: '#9a5f45' },
  charcoal: { name: 'Charcoal', hex: '#2f2f33' },
  white: { name: 'White', hex: '#ffffff' },
} satisfies Record<string, ColorSwatch>

// Dummy data — replace with your "new arrivals" API response.
export const newArrivals: NewArrival[] = [
  {
    id: 'na-blazer',
    name: 'Linen Blazer',
    price: 2499,
    imageUrl: pexelsImage(10228177, 400, 400),
    imageAlt: 'Woman in an oversized black blazer',
    colors: [C.cream, C.espresso, C.ivory],
    href: '/product-detail',
  },
  {
    id: 'na-shirt',
    name: 'Casual Shirt',
    price: 1299,
    imageUrl: pexelsImage(9785839, 400, 400),
    imageAlt: 'Man in a beige button-up shirt over a black tee',
    colors: [C.taupe, C.sand, C.black],
    href: '/product-detail',
  },
  {
    id: 'na-sweater',
    name: 'Knit Sweater',
    price: 1799,
    imageUrl: pexelsImage(7760243, 400, 400),
    imageAlt: 'Woman in a chunky oatmeal knit sweater',
    colors: [C.black, C.camel, C.mocha],
    href: '/product-detail',
  },
  {
    id: 'na-sneakers',
    name: 'Classic Sneakers',
    price: 2299,
    // Uncropped so the CSS can pin the shoes (top of the photo) into view
    imageUrl: pexelsImage(7193634, 400, 600),
    imageAlt: 'Pair of white leather sneakers on a pale floor',
    imagePosition: 'top',
    colors: [C.white, C.stone, C.black],
    href: '/product-detail',
  },
  {
    id: 'na-handbag',
    name: 'Leather Handbag',
    price: 2999,
    imageUrl: pexelsImage(9327156, 400, 400),
    imageAlt: 'Black structured leather handbag beside black loafers',
    colors: [C.cocoa, C.camel, C.rust],
    href: '/product-detail',
  },
  {
    id: 'na-hoodie',
    name: 'Oversized Hoodie',
    price: 1999,
    imageUrl: pexelsImage(6311502, 400, 400),
    imageAlt: 'Man in an oversized black hoodie, studio shot',
    colors: [C.black, C.charcoal],
    href: '/product-detail',
  },
]

/* ---------- Sale banner ---------- */

export const saleBanner = {
  eyebrow: 'New Season',
  titleLead: 'Up to',
  titleHighlight: '50% Off',
  subtitle: 'On Selected Styles. Elevate Your Wardrobe Today.',
  ctaLabel: 'Shop the Sale',
  href: '/product-list',
  tagline: ['Better', 'Outfits', 'Brighter', 'You'],
  imageUrl: pexelsImage(3062597, 1600, 560),
  imageAlt: 'Stylish couple in sunglasses on a sunny city street',
}

/* ---------- Lookbook ---------- */

export interface LookbookLook {
  id: string
  imageUrl: string
  imageAlt: string
}

export const lookbook = {
  eyebrow: 'Lookbook',
  title: ['Real People.', 'Real Style.'],
  text: 'Discover how our community styles Vogue & Valor in their own unique way.',
  ctaLabel: 'Explore Lookbook',
  href: '/product-list',
  quote: 'Fashion is not just what you wear, it’s how you feel.',
  quoteBy: 'Vogue & Valor',
  looks: [
    { id: 'lb1', imageUrl: pexelsImage(18031399, 320, 420), imageAlt: 'Woman in a black outfit and sunglasses on a city street' },
    { id: 'lb2', imageUrl: pexelsImage(13615298, 320, 420), imageAlt: 'Man in a tan jacket, shirt and tie at night' },
    { id: 'lb3', imageUrl: pexelsImage(36352974, 320, 420), imageAlt: 'Woman in a cream trench coat and sunglasses on a city street' },
    { id: 'lb4', imageUrl: pexelsImage(17294850, 320, 420), imageAlt: 'Man in a beige outfit and sunglasses sitting on steps' },
  ] satisfies LookbookLook[],
}
