import Link from "next/link";

export default function HomePage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-10 text-gray-900">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Beranda</h1>
      <p className="text-gray-700 mb-8">
        Manga Vault menyimpan koleksi manga pilihan untuk dipinjam, dibaca, dan dikenang.
      </p>
      <Link
        href="/catalog"
        className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-semibold px-5 py-2.5 rounded-lg transition"
      >
        Katalog Digital
      </Link>
    </main>
  );
}