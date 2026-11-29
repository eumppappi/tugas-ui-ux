export default function BookSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col bg-white border border-gray-300 rounded-lg p-5 shadow-sm animate-pulse"
    >
      {/* Placeholder kategori */}
      <div className="h-5 bg-gray-200 rounded w-1/3 mb-3"></div>

      {/* Placeholder judul */}
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>

      {/* Placeholder penulis */}
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>

      {/* Placeholder badge status dan tombol */}
      <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-auto">
        <div className="h-6 bg-gray-200 rounded-full w-16"></div>
        <div className="h-10 bg-gray-200 rounded w-28"></div>
      </div>
    </div>
  );
}