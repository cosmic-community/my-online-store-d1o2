import type { Metadata } from 'next';
import { getProducts, getReviews } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';

export const metadata: Metadata = {
  title: 'All Products | My Online Store',
  description: 'Browse our complete collection of products.',
};

export default async function ProductsPage() {
  const [products, reviews] = await Promise.all([
    getProducts(),
    getReviews(),
  ]);

  return (
    <div className="container-main py-12 sm:py-16">
      <div className="mb-10">
        <h1 className="page-heading">All Products</h1>
        <p className="page-subheading">
          Explore our full collection of {products.length} product{products.length !== 1 ? 's' : ''}
        </p>
      </div>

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
          <div className="text-6xl mb-4">🛍️</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No products yet</h3>
          <p className="text-gray-500">Check back soon for new arrivals!</p>
        </div>
      )}
    </div>
  );
}