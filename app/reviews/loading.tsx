export default function ReviewsLoading() {
  return (
    <div className="container-main py-12 sm:py-16">
      <div className="skeleton h-10 w-56 mb-2" />
      <div className="skeleton h-6 w-48 mb-10" />
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="skeleton h-16 w-20 mx-auto mb-4" />
            <div className="skeleton h-5 w-32 mx-auto mb-6" />
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="skeleton h-3 w-full" />
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-3 space-y-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="skeleton h-5 w-32 mb-3" />
              <div className="skeleton h-4 w-full mb-2" />
              <div className="skeleton h-4 w-3/4 mb-4" />
              <div className="skeleton h-4 w-40" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}