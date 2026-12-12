/**
 * Real product photos for the dummy catalog, hosted on Pexels (free to use, no attribution required:
 * https://www.pexels.com/license/). Keys are the old picsum seeds, so the data files stay readable.
 * Anything without an entry here falls back to a random picsum placeholder.
 */

/** Pexels photo ids, picked to match each product's type and colour. */
const PEXELS_IDS: Record<string, number> = {
  // Men's t-shirts & polos
  'levis-tshirt': 17858295, // white crew-neck tee, studio
  'hrx-tshirt': 9558898, // black crew-neck tee, studio
  'puma-tshirt': 4719935, // grey tee
  'roadster-tshirt': 19223930, // beige striped tee
  'nike-tshirt': 17811192, // black fitted tee, studio
  'allen-solly-tshirt': 20559700, // blue polo
  'knit-polo': 8422392, // beige/ecru polo, studio
  'leotude-tshirt': 4584544, // mustard tee, studio

  // Denim jacket gallery (product details page)
  'jacket-1': 6968739,
  'jacket-2': 1040880,
  'jacket-3': 1165641,
  'jacket-4': 11027393,

  // Footwear
  'white-sneakers': 7193634,

  // Denim jacket review / customer photos
  'review-1a': 2479694,
  'review-1b': 7745899,
  'review-1c': 1040880,
  'review-photo-1': 2479694,
  'review-photo-2': 7745899,
  'review-photo-3': 1165641,
  'review-photo-4': 1040880,
}

/**
 * Pexels image URL for a photo id. Pexels crops server-side to the exact size,
 * and `dpr=2` keeps it sharp on retina screens.
 */
export const pexelsImage = (id: number, width: number, height: number): string =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${width}&h=${height}&dpr=2`

/** Image URL for a product key at the given size. */
export const productImage = (key: string, width = 300, height = 400): string => {
  const id = PEXELS_IDS[key]
  if (!id) return `https://picsum.photos/seed/${key}/${width}/${height}`
  return pexelsImage(id, width, height)
}

/** Tees used to fill out card galleries until each product has its own photo set. */
const TEE_GALLERY = [
  'levis-tshirt',
  'hrx-tshirt',
  'puma-tshirt',
  'roadster-tshirt',
  'nike-tshirt',
  'allen-solly-tshirt',
  'knit-polo',
  'leotude-tshirt',
]

/**
 * Placeholder gallery for a product card: its own photo first, then the next
 * `count - 1` tees. Replace with the product's real angle shots when available.
 */
export const productGallery = (key: string, count = 4, width = 300, height = 400) => {
  const start = Math.max(TEE_GALLERY.indexOf(key), 0)
  const keys = [key, ...Array.from({ length: count - 1 }, (_, i) => TEE_GALLERY[(start + i + 1) % TEE_GALLERY.length])]
  return keys.map((k) => productImage(k, width, height))
}
