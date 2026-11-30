import Link from "next/link";
import { notFound } from "next/navigation";
import PdfReader from "../../../../components/PdfReader";
import booksData from "../../../../data/books.json";

export function generateStaticParams() {
  return booksData.map((b) => ({ id: String(b.id) }));
}

export default async function ReadPage({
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href={`/catalog/${book.id}`}
            className="inline-block text-sm font-semibold text-blue-100 underline hover:text-white mb-3"
          >
            ← Back to {book.title}
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {book.title}
          </h1>
          <p className="mt-1 text-blue-100">by {book.author}</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <PdfReader title={book.title} pdf={book.pdf} />
      </section>
    </main>
  );
}