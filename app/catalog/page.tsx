"use client";

import { useState, useEffect } from "react";
import SearchBar from "../../components/SearchBar";
import BookCard from "../../components/BookCard";
import BookSkeleton from "../../components/BookSkeleton";
import booksData from "../../data/books.json";

interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  isAvailable: boolean;
  cover: string;
}

export default function CatalogPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    // Simulated data-fetch delay (600 ms)
    const timer = setTimeout(() => {
      setBooks(booksData);
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.category.toLowerCase().includes(query)
  );

  return (
    <main className="text-gray-900">
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Digital Catalog
          </h1>
          <p className="mt-3 text-slate-300 max-w-2xl">
            Browse the full Manga Vault collection. Type a title, author, or
            genre and the results filter as you type.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar onSearchChange={setQuery} />

        <p aria-live="polite" className="text-sm text-gray-700 text-center -mt-2">
          {isLoading
            ? "Loading collection..."
            : `Showing ${filteredBooks.length} of ${books.length} titles`}
        </p>

        <div
          aria-busy={isLoading}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6"
        >
          {isLoading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <BookSkeleton key={index} />
            ))
          ) : filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                title={book.title}
                author={book.author}
                category={book.category}
                isAvailable={book.isAvailable}
                cover={book.cover}
              />
            ))
          ) : (
            <div
              role="status"
              className="col-span-full text-center py-12 text-gray-700 bg-white border border-gray-300 rounded-lg"
            >
              No manga found. Try a different keyword.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}