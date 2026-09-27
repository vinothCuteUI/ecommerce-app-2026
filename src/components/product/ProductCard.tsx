import React from "react";
import { Heart } from "lucide-react";
import type { ProductCardProps } from "../../types/product";
import RatingPill from "../common/RatingPill";





const ProductCard: React.FC<ProductCardProps> = ({
  imageUrl,
  imageAlt,
  rating,
  reviewCount,
  brand,
  title,
  price,
  mrp,
  currencySymbol = "Rs.",
  onClick,
  onWishlist,
}) => {
  const discountPercent =
    mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : null;

  return (
    <div
      onClick={onClick}
      className="w-full relative max-w-[220px] bg-white rounded-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow duration-200"
    >
      {/* Image */}
      <div className="relative bg-gray-50">
        <img
          src={imageUrl}
          alt={imageAlt ?? title}
          className="w-full h-56 object-cover object-top"
        />
        {/* Rating pill */}
        <div className="absolute bottom-2 left-2">
        <RatingPill rating={rating} reviewCount={reviewCount} />
        </div>
        {onWishlist && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onWishlist();
            }}
            aria-label="Add to wishlist"
            className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-full bg-white/90 shadow-sm hover:bg-white"
          >
            <Heart size={14} className="text-gray-500" />
          </button>
        )}
      </div>

      {/* Info */}
      <div className="p-3 space-y-1.5">
        
        {/* Brand & title */}
        <div>
          <p className="text-sm font-semibold text-gray-900 leading-tight">
            {brand}
          </p>
          <p className="text-sm text-gray-500 leading-tight">{title}</p>
        </div>

        {/* Price */}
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
      </div>
    </div>
  );
};

export default ProductCard;


