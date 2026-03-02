import Link from 'next/link';
import type { Review } from '@/types';
import StarRating from '@/components/StarRating';

interface ReviewCardProps {
  review: Review;
  showProduct?: boolean;
}

export default function ReviewCard({ review, showProduct = true }: ReviewCardProps) {
  const reviewerName = review.metadata?.reviewer_name || 'Anonymous';
  const rating = review.metadata?.rating ?? 0;
  const comment = review.metadata?.comment;
  const product = review.metadata?.product;

  const initials = reviewerName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
          {initials}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h4 className="font-semibold text-gray-900">{reviewerName}</h4>
            <StarRating rating={rating} size="sm" />
          </div>

          {showProduct && product && (
            <Link
              href={`/products/${product.slug}`}
              className="inline-block text-sm text-primary-600 hover:text-primary-700 font-medium mt-1 transition-colors"
            >
              on {product.title}
            </Link>
          )}

          {comment && (
            <p className="mt-3 text-gray-600 leading-relaxed">{comment}</p>
          )}
        </div>
      </div>
    </div>
  );
}