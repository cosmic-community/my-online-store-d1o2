import type { Metadata } from 'next';
import { getCategories } from '@/lib/cosmic';
import CategoryCard from '@/components/CategoryCard';

export const metadata: Metadata = {
  title: 'Categories | My Online Store',
  description: 'Browse our product categories.',
};

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="container-main py-12 sm:py-16">
      <div className="mb-10">
        <h1 className="page-heading">Product Categories</h1>
        <p className="page-subheading">
          Browse our {categories.length} categor{categories.length !== 1 ? 'ies' : 'y'}
        </p>
      </div>

      {categories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <div className="text-6xl mb-4">🏷️</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No categories yet</h3>
          <p className="text-gray-500">Categories will appear here once created.</p>
        </div>
      )}
    </div>
  );
}