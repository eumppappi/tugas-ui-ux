import Link from "next/link";
import { notFound } from "next/navigation";
import booksData from "../../../data/books.json";

export function generateStaticParams() {
  return booksData.map((b) => ({ id: String(b.id) }));
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = booksData.find((b) => String(b.id) === id);

  if (!book) notFound();

  return (
    <main className="text-gray-900">
      <section className="bg-gradient-to-r from-blue-950 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <Link
            href="/catalog"
            className="inline-block text-sm font-semibold text-blue-100 underline hover:text-white mb-4"
          >
            ← Back to Digital Catalog
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {book.title}
          </h1>
          <p className="mt-2 text-blue-100">by {book.author}</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Cover */}
        <div className="md:col-span-1 max-w-xs w-full mx-auto md:mx-0">
          <div className="relative aspect-[2/3] rounded-lg overflow-hidden shadow-md bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
            <span aria-hidden="true" className="text-8xl font-extrabold text-white/80">
              {book.title.charAt(0)}
            </span>
            <div
              role="img"
              aria-label={`Cover of ${book.title}`}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${book.cover}')` }}
            />
          </div>
        </div>

        {/* Info */}
        <div className="md:col-span-2">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-800 bg-blue-50 px-3 py-1 rounded">
            {book.category}
          </span>

          <h2 className="text-2xl font-bold text-gray-900 mt-5 mb-2">Synopsis</h2>
          <p className="text-gray-700 max-w-2xl">{book.synopsis}</p>

          <div className="mt-8 bg-white border border-gray-300 rounded-lg p-6 shadow-sm max-w-2xl">
            <h2 className="text-lg font-bold text-gray-900 mb-1">Read this title</h2>
            <p className="text-sm text-gray-700 mb-4">
              Opens the built-in PDF reader, so you can read right here in your browser.
            </p>
            <Link
              href={`/catalog/${book.id}/read`}
              className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-lg transition"
            >
              Read now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}