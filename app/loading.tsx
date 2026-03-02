export default function Loading() {
  return (
    <div className="min-h-screen">
      {/* Hero skeleton */}
      <div className="bg-primary-900 py-28">
        <div className="container-main">
          <div className="skeleton h-6 w-48 mb-6 opacity-20" />
          <div className="skeleton h-14 w-96 mb-4 opacity-20" />
          <div className="skeleton h-14 w-72 mb-6 opacity-20" />
          <div className="skeleton h-6 w-80 opacity-20" />
        </div>
      </div>

      {/* Products skeleton */}
      <div className="container-main py-16">
        <div className="skeleton h-10 w-64 mb-2" />
        <div className="skeleton h-6 w-48 mb-10" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100">
              <div className="skeleton h-56 w-full rounded-none" />
              <div className="p-5">
                <div className="skeleton h-5 w-3/4 mb-3" />
                <div className="skeleton h-4 w-1/2 mb-3" />
                <div className="skeleton h-7 w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}