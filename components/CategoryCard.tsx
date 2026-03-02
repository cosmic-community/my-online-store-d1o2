import Link from 'next/link';
import type { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const image = category.metadata?.image;
  const name = category.metadata?.name || category.title;
  const description = category.metadata?.description;

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm card-hover block"
    >
      {/* Image */}
      <div className="relative h-48 sm:h-56 overflow-hidden bg-gradient-to-br from-primary-100 to-primary-50">
        {image ? (
          <img
            src={`${image.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={250}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl">🏷️</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
        {description && (
          <p className="text-sm text-white/80 line-clamp-2">{description}</p>
        )}
      </div>
    </Link>
  );
}