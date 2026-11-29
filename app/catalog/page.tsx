"use client";

import { useState, useEffect } from "react";
import SearchBar from "../../components/SearchBar";
import BookCard from "../../components/BookCard";
import BookSkeleton from "../../components/BookSkeleton";
import Button from "../../components/Button";
import booksData from "../../data/books.json";

interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  isAvailable: boolean;
}

export default function CatalogPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    // Simulasi delay pengambilan data asynchronous (600 ms)
    const timer = setTimeout(() => {
      setBooks(booksData);
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  // Penyaringan dari masukan pencarian (sudah dinormalisasi oleh SearchBar)
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.category.toLowerCase().includes(query)
  );

  return (
    <main className="text-gray-900">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-2">
          <h1 className="text-2xl font-bold text-gray-900">Katalog Digital</h1>
          <Button label="Jelajahi Koleksi" variant="secondary" />
        </div>

        <p className="text-gray-700">
          Koleksi dimuat secara dinamis dengan umpan balik visual sesuai Doherty Threshold.
        </p>

        <SearchBar onSearchChange={setQuery} />

        <div
          aria-busy={isLoading}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8"
        >
          {isLoading ? (
            // Saat loading: tampilkan 4 Skeleton Screen
            Array.from({ length: 4 }).map((_, index) => (
              <BookSkeleton key={index} />
            ))
          ) : filteredBooks.length > 0 ? (
            // Setelah selesai: render data nyata dari books.json dengan .map()
            filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                title={book.title}
                author={book.author}
                category={book.category}
                isAvailable={book.isAvailable}
              />
            ))
          ) : (
            <div
              role="status"
              className="col-span-full text-center py-12 text-gray-700 bg-white border border-gray-300 rounded-lg"
            >
              Manga yang Anda cari tidak ditemukan. Coba kata kunci lain.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}