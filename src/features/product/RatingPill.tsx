import React from 'react'
import { formatReviewCount } from '../../utils/format'
import { Star } from 'lucide-react'

const RatingPill:React.FC< {rating: number; reviewCount: number;}> = ({rating, reviewCount}) => {
    return  (
        <div className="inline-flex items-center gap-1 bg-gray-100 rounded-xs px-1.5 py-0.5 text-xs font-medium text-gray-700">
          <span>{rating.toFixed(1)}</span>
          <Star size={11} className="fill-(--primary-color) text-(--primary-color)" />
          <span className="text-gray-400">|</span>
          <span className="text-gray-500">{formatReviewCount(reviewCount)}</span>
        </div>
    )
}

export default RatingPill
