import type { InventoryStatus } from '@/types';

interface InventoryBadgeProps {
  status: InventoryStatus;
  size?: 'sm' | 'md';
}

const statusConfig: Record<InventoryStatus, { label: string; classes: string; dot: string }> = {
  'In Stock': {
    label: 'In Stock',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500',
  },
  'Low Stock': {
    label: 'Low Stock',
    classes: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500',
  },
  'Out of Stock': {
    label: 'Out of Stock',
    classes: 'bg-red-50 text-red-700 border-red-200',
    dot: 'bg-red-500',
  },
};

export default function InventoryBadge({ status, size = 'md' }: InventoryBadgeProps) {
  const config = statusConfig[status];

  if (!config) {
    return null;
  }

  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1';
  const dotSize = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${config.classes} ${sizeClasses}`}
    >
      <span className={`${dotSize} rounded-full ${config.dot} animate-pulse`} />
      {config.label}
    </span>
  );
}