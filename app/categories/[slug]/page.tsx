// app/categories/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategoryBySlug, getProductsByCategory, getReviews } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) {
    return { title: 'Category Not Found | My Online Store' };
  }
  return {
    title: `${category.metadata?.name || category.title} | My Online Store`,
    description: category.metadata?.description || `Browse products in ${category.title}.`,
  };
}

export default async function CategoryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const [products, reviews] = await Promise.all([
    getProductsByCategory(category.id),
    getReviews(),
  ]);

  const categoryName = category.metadata?.name || category.title;
  const categoryDescription = category.metadata?.description;
  const categoryImage = category.metadata?.image;

  return (
    <div>
      {/* Category Header */}
      <div className="relative bg-gradient-to-br from-primary-800 to-primary-900 text-white overflow-hidden">
        {categoryImage && (
          <div className="absolute inset-0 opacity-20">
            <img
              src={`${categoryImage.imgix_url}?w=1920&h=600&fit=crop&auto=format,compress`}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="container-main relative py-16 sm:py-20">
          <nav className="flex items-center gap-2 text-sm text-primary-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/categories" className="hover:text-white transition-colors">
              Categories
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-white">{categoryName}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold">{categoryName}</h1>
          {categoryDescription && (
            <p className="mt-3 text-primary-200 text-lg max-w-2xl">{categoryDescription}</p>
          )}
          <p className="mt-4 text-primary-300 text-sm">
            {products.length} product{products.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="container-main py-12 sm:py-16">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => {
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
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products in this category</h3>
            <p className="text-gray-500 mb-6">Check back soon for new additions!</p>
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
            >
              Browse All Products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}