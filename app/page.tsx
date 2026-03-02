import Link from 'next/link';
import { getProducts, getCategories, getReviews } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import type { Review } from '@/types';

function getAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, r) => acc + (r.metadata?.rating ?? 0), 0);
  return sum / reviews.length;
}

export default async function HomePage() {
  const [products, categories, reviews] = await Promise.all([
    getProducts(),
    getCategories(),
    getReviews(),
  ]);

  const featuredProducts = products.slice(0, 4);
  const averageRating = getAverageRating(reviews);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent-400 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-400 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
        </div>
        <div className="container-main relative py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-accent-500/20 border border-accent-400/30 rounded-full text-accent-300 text-sm font-medium mb-6">
              ✨ Welcome to My Online Store
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Discover Quality
              <span className="block text-accent-400">Products You&apos;ll Love</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-primary-200 max-w-xl leading-relaxed">
              Browse our curated collection of products, read honest customer reviews, and find exactly what you need.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="inline-flex items-center px-8 py-3.5 bg-accent-500 hover:bg-accent-600 text-white font-semibold rounded-xl transition-colors duration-200 shadow-lg shadow-accent-500/25"
              >
                Shop Now
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors duration-200 border border-white/20"
              >
                Browse Categories
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg">
            <div>
              <p className="text-3xl font-bold text-white">{products.length}</p>
              <p className="text-primary-300 text-sm mt-1">Products</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">{categories.length}</p>
              <p className="text-primary-300 text-sm mt-1">Categories</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">{reviews.length > 0 ? averageRating.toFixed(1) : '—'}</p>
              <p className="text-primary-300 text-sm mt-1">Avg Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container-main py-16 sm:py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="page-heading">Featured Products</h2>
            <p className="page-subheading">Handpicked just for you</p>
          </div>
          <Link
            href="/products"
            className="hidden sm:inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            View All
            <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => {
              const productReviews = reviews.filter(
                (r) => r.metadata?.product?.id === product.id
              );
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  reviews={productReviews}
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <p className="text-gray-500 text-lg">No products available yet.</p>
            <p className="text-gray-400 mt-1">Check back soon for new arrivals!</p>
          </div>
        )}

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/products"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
          >
            View All Products →
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-main">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="page-heading">Shop by Category</h2>
              <p className="page-subheading">Find what you&apos;re looking for</p>
            </div>
            <Link
              href="/categories"
              className="hidden sm:inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              All Categories
              <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {categories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-100">
              <p className="text-gray-500 text-lg">No categories available yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Reviews Highlight */}
      {reviews.length > 0 && (
        <section className="container-main py-16 sm:py-20">
          <div className="text-center mb-12">
            <h2 className="page-heading">What Our Customers Say</h2>
            <p className="page-subheading mx-auto">Real reviews from real customers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.slice(0, 3).map((review) => (
              <div
                key={review.id}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }, (_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${
                        i < (review.metadata?.rating ?? 0)
                          ? 'text-accent-400'
                          : 'text-gray-200'
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-4 line-clamp-3">
                  &ldquo;{review.metadata?.comment || 'Great product!'}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-gray-900 text-sm">
                    {review.metadata?.reviewer_name || 'Anonymous'}
                  </p>
                  {review.metadata?.product && (
                    <p className="text-xs text-gray-400">
                      on {review.metadata.product.title}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/reviews"
              className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors duration-200"
            >
              Read All Reviews
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}