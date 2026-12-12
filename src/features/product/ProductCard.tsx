import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import type { ProductCardProps } from "../../types/product";
import RatingPill from "./RatingPill";

/** Minimum horizontal drag (px) that counts as a swipe. */
const SWIPE_THRESHOLD = 40;

const ProductCard: React.FC<ProductCardProps> = ({
  imageUrl,
  images,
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

  const slides = images && images.length > 0 ? images : [imageUrl];
  const hasSlider = slides.length > 1;

  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  // A swipe ends with a click event; this stops it from opening the product.
  const swiped = useRef(false);

  const goTo = (next: number) =>
    setIndex((next + slides.length) % slides.length);

  // Arrow/dot clicks must not bubble up to the card's onClick.
  const handleControl = (e: React.MouseEvent, next: number) => {
    e.stopPropagation();
    goTo(next);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    swiped.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    swiped.current = true;
    goTo(delta < 0 ? index + 1 : index - 1);
  };

  const handleCardClick = () => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    onClick?.();
  };

  return (
    <div
      onClick={handleCardClick}
      // Snap back to the main photo when the pointer leaves, like most fashion stores.
      onMouseLeave={() => setIndex(0)}
      className="group w-full relative max-w-[220px] bg-white rounded-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow duration-200"
    >
      {/* Image slider */}
      <div
        className="relative bg-gray-50 overflow-hidden"
        onTouchStart={hasSlider ? handleTouchStart : undefined}
        onTouchEnd={hasSlider ? handleTouchEnd : undefined}
        role={hasSlider ? "region" : undefined}
        aria-roledescription={hasSlider ? "carousel" : undefined}
        aria-label={hasSlider ? `${brand} ${title} photos` : undefined}
      >
        <div
          className="flex transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((src, i) => (
            <img
              key={src + i}
              src={src}
              alt={i === 0 ? imageAlt ?? title : `${imageAlt ?? title} – photo ${i + 1}`}
              aria-hidden={i !== index}
              loading={i === 0 ? "eager" : "lazy"}
              draggable={false}
              className="w-full h-56 shrink-0 object-cover object-top select-none"
            />
          ))}
        </div>

        {hasSlider && (
          <>
            <button
              type="button"
              onClick={(e) => handleControl(e, index - 1)}
              aria-label="Previous photo"
              className="absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-sm opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-white"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={(e) => handleControl(e, index + 1)}
              aria-label="Next photo"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-sm opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-white"
            >
              <ChevronRight size={16} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-2.5 right-2 flex gap-1">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => handleControl(e, i)}
                  aria-label={`Show photo ${i + 1} of ${slides.length}`}
                  aria-current={i === index}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-4 bg-(--primary-color)" : "w-1.5 bg-white/80 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}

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
            <span className="text-xs font-medium text-(--primary-text)">
              ({discountPercent}% OFF)
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
