import { useMemo } from 'react'
import { calculatePriceSummary } from '../../types/pricing'
import type { PriceSummary, PriceSummaryOptions, PricedItem } from '../../types/pricing'

/**
 * Price breakdown for any list of items: the cart sidebar, the order details page, a checkout review.
 * Recalculates only when the items or a fee change.
 *
 *   Cart:    usePriceSummary(selectedItems, { platformFee: PLATFORM_FEE, donation })
 *   Order:   usePriceSummary(details.items, { shippingFee: details.order.shippingFee })
 */
export function usePriceSummary(
  items: PricedItem[],
  { platformFee = 0, shippingFee = 0, donation = 0 }: PriceSummaryOptions = {}
): PriceSummary {
  return useMemo(
    () => calculatePriceSummary(items, { platformFee, shippingFee, donation }),
    [items, platformFee, shippingFee, donation]
  )
}
