import React from 'react'
import { Star, Sparkles, ThumbsUp, ThumbsDown } from 'lucide-react'
import type { ReviewItem, ReviewsProps } from '../../types/product'

const TEAL = '#0d9488'
const GOLD = '#f5a623'
const ACCENT = 'var(--primary-color)'



const RatingBar: React.FC<{ star: number; count: number; maxCount: number }> = ({
  star,
  count,
  maxCount,
}) => {
  const widthPercent = maxCount > 0 ? Math.max((count / maxCount) * 100, 2) : 2
  const barColor = star === 1 ? ACCENT : TEAL

  return (
    <div className='flex items-center gap-2 text-xs text-gray-600'>
      <span className='w-6 text-right'>{star}★</span>
      <div className='w-32 h-1.5 rounded-full bg-gray-100 overflow-hidden'>
        <div
          className='h-full rounded-full'
          style={{ width: `${widthPercent}%`, backgroundColor: barColor }}
        />
      </div>
      <span className='w-6 text-gray-400'>{count}</span>
    </div>
  )
}

const StarRow: React.FC<{ rating: number; size?: number }> = ({ rating, size = 14 }) => (
  <div className='flex items-center gap-0.5'>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={size}
        style={{ color: GOLD }}
        className={i < rating ? 'fill-current' : ''}
      />
    ))}
  </div>
)

const ReviewCard: React.FC<{ review: ReviewItem }> = ({ review }) => {
  const [helpful, setHelpful] = React.useState(review.helpfulCount ?? 0)
  const [unhelpful, setUnhelpful] = React.useState(review.unhelpfulCount ?? 0)
  const [voted, setVoted] = React.useState<'up' | 'down' | null>(null)

  const vote = (type: 'up' | 'down') => {
    if (voted === type) return
    if (type === 'up') setHelpful((n) => n + 1)
    else setUnhelpful((n) => n + 1)
    if (voted === 'up') setHelpful((n) => n - 1)
    if (voted === 'down') setUnhelpful((n) => n - 1)
    setVoted(type)
  }

  return (
    <div className='py-5 border-b border-gray-100 last:border-b-0'>
      <div className='flex gap-2.5'>
        <div
          className='flex items-center gap-0.5 text-white text-xs font-semibold rounded px-1.5 py-1 shrink-0 h-fit'
          style={{ backgroundColor: TEAL }}
        >
          {review.rating}
          <Star size={10} className='fill-current' />
        </div>
        <div className='grow'>
          <p className='text-sm text-blue-800 leading-relaxed'>
            {review.text}
          </p>

          {review.images && review.images.length > 0 && (
            <div className='flex gap-2 mt-3 flex-wrap'>
              {review.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${review.author} review photo ${i + 1}`}
                  className='w-16 h-16 object-cover rounded'
                />
              ))}
            </div>
          )}

          <div className='flex items-center justify-between mt-3'>
            <span className='text-xs text-gray-500'>
              {review.author} | {review.date}
              <br/>
              <span className='inline-flex align-middle '>
                <StarRow rating={review.rating} size={13} />
              </span>
            </span>
            <div className='flex items-center gap-4 text-xs text-gray-400'>
              <button
                type='button'
                onClick={() => vote('up')}
                className='flex items-center gap-1 hover:text-gray-600'
              >
                <ThumbsUp
                  size={13}
                  className={voted === 'up' ? 'fill-current text-gray-700' : ''}
                />
                {helpful}
              </button>
              <button
                type='button'
                onClick={() => vote('down')}
                className='flex items-center gap-1 hover:text-gray-600'
              >
                <ThumbsDown
                  size={13}
                  className={voted === 'down' ? 'fill-current text-gray-700' : ''}
                />
                {unhelpful}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const Reviews: React.FC<ReviewsProps> = ({
  overallRating,
  verifiedBuyerCount,
  ratingBreakdown,
  customerPhotos = [],
  reviews,
}) => {
  const maxCount = Math.max(...ratingBreakdown.map((r) => r.count), 1)
  const sortedBreakdown = [...ratingBreakdown].sort((a, b) => b.star - a.star)

  return (
    <div className='mt-6'>
      {/* Ratings summary */}
      <div className='border-t border-gray-200 pt-5'>
        <h3 className='flex items-center gap-1.5 text-sm font-bold tracking-wide text-gray-900 mb-4'>
          RATINGS
          <Sparkles size={14} style={{ color: GOLD }} />
        </h3>

        <div className='flex flex-wrap items-center gap-10'>
          <div>
            <div className='flex items-center gap-1.5'>
              <span className='text-4xl font-semibold text-gray-900'>
                {overallRating.toFixed(1)}
              </span>
              <Star size={22} style={{ color: TEAL }} className='fill-current' />
            </div>
            <p className='text-xs text-gray-500 mt-1'>
              {verifiedBuyerCount} Verified Buyers
            </p>
          </div>

          <div className='space-y-1.5'>
            {sortedBreakdown.map((row) => (
              <RatingBar
                key={row.star}
                star={row.star}
                count={row.count}
                maxCount={maxCount}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Customer photos */}
      {customerPhotos.length > 0 && (
        <div className='border-t border-gray-200 mt-5 pt-5'>
          <h3 className='text-sm font-bold tracking-wide text-gray-900 mb-3'>
            Customer Photos ({customerPhotos.length})
          </h3>
          <div className='flex gap-2 overflow-x-auto'>
            {customerPhotos.map((photo, i) => (
              <img
                key={i}
                src={photo}
                alt={`Customer photo ${i + 1}`}
                className='w-20 h-20 object-cover rounded shrink-0'
              />
            ))}
          </div>
        </div>
      )}

      {/* Reviews list */}
      <div className='border-t border-gray-200 mt-5 pt-5'>
        <h3 className='text-sm font-bold tracking-wide text-gray-900 mb-1'>
          Customer Reviews ({reviews.length})
        </h3>
        <>
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </>
      </div>
    </div>
  )
}

export default Reviews
