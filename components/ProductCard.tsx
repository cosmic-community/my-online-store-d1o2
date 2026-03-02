import Link from 'next/link';
import type { Product, Review } from '@/types';
import StarRating from '@/components/StarRating';
import InventoryBadge from '@/components/InventoryBadge';

interface ProductCardProps {
  product: Product;
  reviews?: Review[];
}

export default function ProductCard({ product, reviews = [] }: ProductCardProps) {
  const featuredImage = product.metadata?.featured_image;
  const price = product.metadata?.price;
  const category = product.metadata?.category;
  const inventoryStatus = product.metadata?.inventory_status;

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((acc, r) => acc + (r.metadata?.rating ?? 0), 0) / reviews.length
      : 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm card-hover block"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        {featuredImage ? (
          <img
            src={`${featuredImage.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={product.title}
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-5xl">📦</span>
          </div>
        )}

        {/* Category badge */}
        {category && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-primary-700 text-xs font-medium px-2.5 py-1 rounded-full shadow-sm">
            {category.metadata?.name || category.title}
          </span>
        )}

        {/* Inventory badge */}
        {inventoryStatus && (
          <div className="absolute top-3 right-3">
            <InventoryBadge status={inventoryStatus} size="sm" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1">
          {product.title}
        </h3>

        {/* Rating */}
        {reviews.length > 0 && (
          <div className="flex items-center gap-2 mt-2">
            <StarRating rating={averageRating} size="sm" />
            <span className="text-xs text-gray-400">({reviews.length})</span>
          </div>
        )}

        {/* Price */}
        {price !== undefined && price !== null && (
          <p className="mt-3 text-xl font-bold text-gray-900">
            ${Number(price).toFixed(2)}
          </p>
        )}
      </div>
    </Link>
  );
}