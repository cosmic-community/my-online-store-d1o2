import type { Metadata } from 'next';
import { getReviews } from '@/lib/cosmic';
import ReviewCard from '@/components/ReviewCard';
import StarRating from '@/components/StarRating';

export const metadata: Metadata = {
  title: 'Customer Reviews | My Online Store',
  description: 'Read what our customers are saying about our products.',
};

export default async function ReviewsPage() {
  const reviews = await getReviews();

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((acc, r) => acc + (r.metadata?.rating ?? 0), 0) / reviews.length
      : 0;

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.metadata?.rating === star).length,
  }));

  return (
    <div className="container-main py-12 sm:py-16">
      <div className="mb-10">
        <h1 className="page-heading">Customer Reviews</h1>
        <p className="page-subheading">
          {reviews.length} review{reviews.length !== 1 ? 's' : ''} from our customers
        </p>
      </div>

      {reviews.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Summary sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
              <div className="text-center mb-6">
                <p className="text-5xl font-bold text-gray-900">
                  {averageRating.toFixed(1)}
                </p>
                <div className="flex justify-center mt-2">
                  <StarRating rating={averageRating} size="lg" />
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}
                </p>
              </div>

              <div className="space-y-3">
                {ratingCounts.map(({ star, count }) => {
                  const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                  return (
                    <div key={star} className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-600 w-6 text-right">
                        {star}
                      </span>
                      <svg className="w-4 h-4 text-accent-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent-400 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-500 w-8">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Reviews list */}
          <div className="lg:col-span-3 space-y-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} showProduct={true} />
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <div className="text-6xl mb-4">⭐</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No reviews yet</h3>
          <p className="text-gray-500">Customer reviews will appear here.</p>
        </div>
      )}
    </div>
  );
}