import Button from "./Button";

interface BookCardProps {
  title: string;
  author: string;
  category: string;
  isAvailable: boolean;
  cover?: string;
}

export default function BookCard({
  title,
  author,
  category,
  isAvailable,
  cover
}: BookCardProps) {
  return (
    <div className="flex flex-col bg-white border border-gray-300 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">
      {/* Cover: blok gelap + huruf awal sebagai cadangan jika gambar belum ada */}
      <div className="relative aspect-[2/3] mb-4 rounded-md overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
        <span aria-hidden="true" className="text-6xl font-extrabold text-white/80">
          {title.charAt(0)}
        </span>
        {cover && (
          <div
            role="img"
            aria-label={`Cover of ${title}`}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${cover}')` }}
          />
        )}
      </div>

      <span className="self-start text-xs font-bold uppercase tracking-wider text-blue-800 bg-blue-50 px-2 py-1 rounded">
        {category}
      </span>

      <h3 className="text-lg font-bold text-gray-900 mt-2 mb-1">
        {title}
      </h3>

      <p className="text-sm text-gray-700 mb-4">
        Author: {author}
      </p>

      <div className="flex justify-between items-center border-t border-gray-100 pt-3 mt-auto">
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
          isAvailable
            ? "bg-green-800 text-white"
            : "bg-red-800 text-white"
        }`}>
          {isAvailable ? "Available" : "Borrowed"}
        </span>

        <Button
          label={isAvailable ? "Borrow E-Book" : "Reserve"}
        />
      </div>
    </div>
  );
}