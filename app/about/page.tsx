export default function AboutPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-10 text-gray-900">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Profil & Layanan</h1>
      <p className="text-gray-700 mb-8">
        Manga Vault adalah perpustakaan digital yang mengelola koleksi manga.
        Layanan kami meliputi peminjaman e-book, reservasi koleksi yang sedang
        dipinjam, dan penelusuran katalog digital.
      </p>
      <div className="bg-white p-6 rounded-lg border border-gray-300 shadow-sm">
        <p className="text-sm text-gray-700">Jam layanan: Senin–Jumat, 08.00–16.00 WIB.</p>
      </div>
    </main>
  );
}