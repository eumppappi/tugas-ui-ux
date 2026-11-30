import Link from "next/link";

interface BookCardProps {
  id: number;
  title: string;
  author: string;
  category: string;
  cover?: string;
}

export default function BookCard({
  id,
  title,
  author,
  category,
  cover
}: BookCardProps) {
  return (
    <Link
      href={`/catalog/${id}`}
      className="group flex flex-col bg-white border border-gray-300 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
    >
      <div className="relative aspect-[2/3] mb-4 rounded-md overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
        <span aria-hidden="true" className="text-6xl font-extrabold text-white/80">
          {title.charAt(0)}
        </span>
        {cover && (
          <div
            role="img"
            aria-label={`Cover of ${title}`}
            className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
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

      <span className="mt-auto text-center font-semibold text-white bg-blue-700 group-hover:bg-blue-800 px-4 py-2 rounded-md transition">
        Read now
      </span>
    </Link>
  );
}