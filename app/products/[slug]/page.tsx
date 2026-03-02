// app/products/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductBySlug, getReviewsByProduct } from '@/lib/cosmic';
import StarRating from '@/components/StarRating';
import ReviewCard from '@/components/ReviewCard';
import InventoryBadge from '@/components/InventoryBadge';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: 'Product Not Found | My Online Store' };
  }
  return {
    title: `${product.title} | My Online Store`,
    description: product.metadata?.description || `Buy ${product.title} at My Online Store.`,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const reviews = await getReviewsByProduct(product.id);
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((acc, r) => acc + (r.metadata?.rating ?? 0), 0) / reviews.length
      : 0;

  const featuredImage = product.metadata?.featured_image;
  const gallery = product.metadata?.gallery;
  const category = product.metadata?.category;
  const price = product.metadata?.price;
  const description = product.metadata?.description;
  const inventoryStatus = product.metadata?.inventory_status;

  return (
    <div className="container-main py-12 sm:py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-primary-600 transition-colors">
          Home
        </Link>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <Link href="/products" className="hover:text-primary-600 transition-colors">
          Products
        </Link>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-gray-900 font-medium">{product.title}</span>
      </nav>

      {/* Product Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          {featuredImage ? (
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <img
                src={`${featuredImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={product.title}
                width={600}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
          ) : (
            <div className="bg-gray-100 rounded-2xl aspect-square flex items-center justify-center">
              <span className="text-6xl">📦</span>
            </div>
          )}

          {/* Gallery */}
          {gallery && gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-3 mt-4">
              {gallery.map((img, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl overflow-hidden border border-gray-100 aspect-square"
                >
                  <img
                    src={`${img.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                    alt={`${product.title} gallery ${index + 1}`}
                    width={150}
                    height={150}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="inline-block text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full hover:bg-primary-100 transition-colors mb-4"
            >
              {category.metadata?.name || category.title}
            </Link>
          )}

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
            {product.title}
          </h1>

          {/* Rating */}
          {reviews.length > 0 && (
            <div className="flex items-center gap-3 mt-4">
              <StarRating rating={averageRating} />
              <span className="text-sm text-gray-500">
                {averageRating.toFixed(1)} ({reviews.length} review{reviews.length !== 1 ? 's' : ''})
              </span>
            </div>
          )}

          {/* Price */}
          {price !== undefined && price !== null && (
            <div className="mt-6">
              <p className="text-4xl font-bold text-gray-900">
                ${Number(price).toFixed(2)}
              </p>
            </div>
          )}

          {/* Inventory */}
          {inventoryStatus && (
            <div className="mt-4">
              <InventoryBadge status={inventoryStatus} />
            </div>
          )}

          {/* Description */}
          {description && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
              <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed">
                <p>{description}</p>
              </div>
            </div>
          )}

          {/* Product Content */}
          {product.content && (
            <div className="mt-6 prose prose-gray max-w-none text-gray-600 leading-relaxed">
              <div dangerouslySetInnerHTML={{ __html: product.content }} />
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-16 pt-12 border-t border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Customer Reviews ({reviews.length})
        </h2>

        {reviews.length > 0 ? (
          <div className="space-y-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} showProduct={false} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-100">
            <div className="text-4xl mb-3">💬</div>
            <p className="text-gray-500">No reviews yet for this product.</p>
          </div>
        )}
      </section>
    </div>
  );
}