import { DEFAULT_CURRENCY } from '../config/commerce'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
// Used for product price labels. The listing design shows "Rs. 395"; change INR to '₹' here to switch all cards.
const CURRENCY_SYMBOLS: Record<string, string> = { INR: 'Rs.', USD: '$' }

export const getCurrencySymbol = (currency: string = DEFAULT_CURRENCY): string =>
  CURRENCY_SYMBOLS[currency] ?? currency

/** One money formatter for the whole app: ₹1,099 / $245.00 */
export const formatCurrency = (
  amount: number,
  currency: string = DEFAULT_CURRENCY
): string => {
  const inr = currency === 'INR'
  return new Intl.NumberFormat(inr ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: inr ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

// ISO strings are split by hand so the shown day never shifts with the viewer's timezone.
const parts = (iso: string) => {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return { y, m, d }
}

/** '2026-10-28' -> '28 Oct 2026' */
export const formatDate = (iso: string): string => {
  const { y, m, d } = parts(iso)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

/** '2026-10-28' -> '28 Oct' */
export const formatDateShort = (iso: string): string => {
  const { m, d } = parts(iso)
  return `${d} ${MONTHS[m - 1]}`
}

export const addDays = (date: Date, days: number): Date => {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

/** [6, 8] -> '29 Nov - 1 Dec' (relative to today) */
export const formatDeliveryRange = (
  [fromDays, toDays]: [number, number],
  from: Date = new Date()
): string => {
  const label = (d: Date) => `${d.getDate()} ${MONTHS[d.getMonth()]}`
  return `${label(addDays(from, fromDays))} - ${label(addDays(from, toDays))}`
}

/** Ids are stored without '#'. Add it only for display. */
export const formatOrderId = (id: string): string => `#${id}`



export const formatReviewCount = (count: number): string => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(count % 1000 === 0 ? 0 : 1)}k`;
  }
  return count.toString();
}

export const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN')}`

export const omitProperties = <T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> => {
  const result = { ...obj };

  keys.forEach((key) => {
    delete result[key];
  });

  return result;
};

// Applied through Button's `style` prop so they always win over the size classes.
export const crimsonButtonStyle: React.CSSProperties = {
  backgroundColor: 'var(--primary-color)',
  fontSize: 11,
  paddingTop: 12,
  paddingBottom: 12,
}

export const grayButtonStyle: React.CSSProperties = {
  backgroundColor: '#efeff1',
  borderColor: 'transparent',
  color: '#1f2937',
  fontSize: 11,
  paddingTop: 12,
  paddingBottom: 12,
}
