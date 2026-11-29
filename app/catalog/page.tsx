"use client";

import { useState } from "react";
import SearchBar from "../../components/SearchBar";
import BookCard from "../../components/BookCard";
import Button from "../../components/Button";

const initialBooks = [
  { id: 1, title: "Death Note", author: "Tsugumi Ohba & Takeshi Obata", category: "Thriller Psikologis", isAvailable: true },
  { id: 2, title: "Demon Slayer", author: "Koyoharu Gotouge", category: "Aksi Fantasi", isAvailable: false },
  { id: 3, title: "Firefly Wedding", author: "Oreco Tachibana", category: "Romansa Fantasi", isAvailable: true },
  { id: 4, title: "Horimiya", author: "HERO & Daisuke Hagiwara", category: "Romansa Sekolah", isAvailable: true },
  { id: 5, title: "Tokyo Ghoul", author: "Sui Ishida", category: "Horor Gelap", isAvailable: false },
  { id: 6, title: "Chainsaw Man", author: "Tatsuki Fujimoto", category: "Aksi Horor", isAvailable: true },
];

export default function CatalogPage() {
  const [filteredBooks, setFilteredBooks] = useState(initialBooks);

  const handleSearch = (query: string) => {
    if (!query) {
      setFilteredBooks(initialBooks);
      return;
    }

    // Menyaring berdasarkan masukan yang sudah dinormalisasi
    const results = initialBooks.filter(
      (book) =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query)
    );
    setFilteredBooks(results);
  };

  return (
    <main className="text-gray-900">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-2">
          <h1 className="text-2xl font-bold text-gray-900">Katalog Digital</h1>
          <Button label="Jelajahi Koleksi" variant="secondary" />
        </div>

        <p className="text-gray-700">
          Gunakan kolom pencarian di bawah untuk menemukan koleksi manga.
        </p>

        <SearchBar onSearchChange={handleSearch} />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {filteredBooks.length > 0 ? (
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