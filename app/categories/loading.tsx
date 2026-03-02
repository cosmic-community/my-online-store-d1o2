export default function CategoriesLoading() {
  return (
    <div className="container-main py-12 sm:py-16">
      <div className="skeleton h-10 w-64 mb-2" />
      <div className="skeleton h-6 w-48 mb-10" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100">
            <div className="skeleton h-48 w-full rounded-none" />
            <div className="p-5">
              <div className="skeleton h-6 w-3/4 mb-2" />
              <div className="skeleton h-4 w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}