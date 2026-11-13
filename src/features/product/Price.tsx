import React from 'react'
import type { ProductCardProps } from '../../types/product';

export type PriceProps = Pick<ProductCardProps, "price" | "currencySymbol" | "mrp">;

const Price:React.FC<PriceProps> = ({price, currencySymbol, mrp}) => {
    const discountPercent =
    mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : null;
    

    return (
       <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-sm font-semibold text-gray-900">
            {currencySymbol} {price}
          </span>
          {mrp && mrp > price && (
            <span className="text-xs text-gray-400 line-through">
              {currencySymbol} {mrp}
            </span>
          )}
          {discountPercent !== null && (
            <span className="text-xs font-medium text-orange-500">
              ({discountPercent}% OFF)
            </span>
          )}
        </div>
    )
}

export default Price
