"use client";

import { useState } from "react";

interface SearchBarProps {
  onSearchChange: (query: string) => void;
}

export default function SearchBar({ onSearchChange }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    setSearchTerm(rawValue);

    // Postel's Law: terima masukan apa adanya (liberal),
    // olah menjadi format seragam (conservative)
    const normalizedQuery = rawValue.trim().toLowerCase();
    onSearchChange(normalizedQuery);
  };

  return (
    <div className="w-full max-w-xl mx-auto my-6">
      {/* Label terikat untuk pembaca layar (screen reader) */}
      <label htmlFor="catalog-search" className="sr-only">
        Cari Judul Manga atau Penulis
      </label>

      <div className="relative flex items-center">
        <input
          id="catalog-search"
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          placeholder="Cari judul manga, penulis, atau kategori..."
          aria-label="Cari judul manga atau penulis"
          className="w-full px-4 py-3 pl-11 text-sm bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-900 placeholder-gray-500"
        />

        {/* Ikon pencarian */}
        <div className="absolute left-3 text-gray-500 pointer-events-none">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Tombol bersihkan, hanya muncul jika ada teks */}
        {searchTerm && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              onSearchChange("");
            }}
            className="absolute right-3 text-xs text-gray-700 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded"
          >
            Bersihkan
          </button>
        )}
      </div>
    </div>
  );
} 