import { PLATFORM_FEE } from '../../config/commerce'
import type { CartItem } from '../../types/product'
import type { PriceSummary } from '../../types/pricing'
import { usePriceSummary } from './usePriceSummary'

export type CartSummary = PriceSummary

interface UseCartSummaryParams {
  /** Only the items the shopper has ticked for checkout */
  selectedItems: CartItem[]
  donateChecked?: boolean
  donateAmount?: number | null
  /** Charged once whenever at least one item is selected */
  platformFee?: number
}

/** The cart's version of usePriceSummary: adds the platform fee and the donation checkbox rules. */
export function useCartSummary({
  selectedItems,
  donateChecked = false,
  donateAmount = null,
  platformFee = PLATFORM_FEE,
}: UseCartSummaryParams): CartSummary {
  return usePriceSummary(selectedItems, {
    platformFee,
    donation: donateChecked && donateAmount ? donateAmount : 0,
  })
}
