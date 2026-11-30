import Link from "next/link";
import BookCard from "../components/BookCard";
import booksData from "../data/books.json";

const totalCollection = booksData.length;
const totalAvailable = booksData.filter((b) => b.isAvailable).length;
const genres = Array.from(new Set(booksData.map((b) => b.category)));
const featured = booksData.filter((b) => b.isAvailable).slice(0, 3);

const stats = [
  { label: "Titles in collection", value: totalCollection },
  { label: "Ready to borrow", value: totalAvailable },
  { label: "Genres", value: genres.length },
];

const steps = [
  {
    title: "Browse the catalog",
    body: "Search by title, author, or genre. Results filter instantly as you type.",
  },
  {
    title: "Borrow or reserve",
    body: "Titles marked Available can be borrowed right away. Borrowed titles can be reserved in advance.",
  },
  {
    title: "Read anywhere",
    body: "Access the digital collection from your phone, tablet, or laptop without visiting a reading room.",
  },
];

export default function HomePage() {
  return (
    <main className="text-gray-900">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div
          className="relative overflow-hidden rounded-2xl text-white bg-blue-950 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(23,37,84,0.92) 0%, rgba(23,37,84,0.75) 50%, rgba(23,37,84,0.3) 100%), url('/hero.jpg')",
          }}
        >
          <div className="px-6 sm:px-10 py-14 sm:py-20 pb-24 sm:pb-28">
            <h1 className="text-sm sm:text-base font-semibold uppercase tracking-widest text-blue-200 mb-4">
              Home
            </h1>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-2xl">
              A vault of handpicked manga, ready to borrow anytime.
            </h2>
            <p className="mt-5 text-lg text-slate-100 max-w-xl">
              Manga Vault keeps a curated collection to borrow, read, and
              remember. From psychological thrillers to school romance, it all
              lives on one digital shelf.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/catalog"
                className="inline-block bg-white text-slate-900 hover:bg-slate-200 font-semibold px-6 py-3 rounded-lg transition"
              >
                Digital Catalog
              </Link>
              <Link
                href="/about"
                className="inline-block border border-white text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-lg transition"
              >
                About & Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white border border-gray-300 rounded-lg p-5 shadow-sm text-center"
            >
              <dt className="text-sm font-medium text-gray-700">{s.label}</dt>
              <dd className="text-4xl font-extrabold text-blue-800 mt-1">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Featured Collection</h2>
        <p className="text-gray-700 mb-6">
          Three titles available to borrow today.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((book) => (
            <BookCard
              key={book.id}
              title={book.title}
              author={book.author}
              category={book.category}
              isAvailable={book.isAvailable}
              cover={book.cover}
            />
          ))}
        </div>
      </section>

      {/* Genres */}
      <section className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Browse by Genre</h2>
          <p className="text-gray-700 mb-5">
            Our collection is grouped so every title is easy to find.
          </p>
          <ul className="flex flex-wrap gap-3">
            {genres.map((g) => (
              <li
                key={g}
                className="text-sm font-bold uppercase tracking-wider text-blue-800 bg-blue-50 border border-blue-200 px-4 py-2 rounded-full"
              >
                {g}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Borrow</h2>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-white border border-gray-300 rounded-lg p-6 shadow-sm">
              <span
                aria-hidden="true"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-700 text-white font-bold mb-4"
              >
                {i + 1}
              </span>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{s.title}</h3>
              <p className="text-sm text-gray-700">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Call to action */}
      <section className="bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold">Ready to start reading?</h2>
          <p className="mt-2 text-blue-50 max-w-xl mx-auto">
            Open the catalog and find your next favorite series.
          </p>
          <Link
            href="/catalog"
            className="inline-block mt-6 bg-white text-blue-800 hover:bg-blue-50 font-semibold px-6 py-3 rounded-lg transition"
          >
            Digital Catalog
          </Link>
        </div>
      </section>
    </main>
  );
}