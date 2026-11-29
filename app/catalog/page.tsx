import Header from "../../components/Header";
import BookCard from "../../components/BookCard";
import Button from "../../components/Button";

const catalogData = [
  {
    id: 1,
    title: "Death Note",
    author: "Tsugumi Ohba & Takeshi Obata",
    category: "Thriller Psikologis",
    isAvailable: true
  },
  {
    id: 2,
    title: "Demon Slayer",
    author: "Koyoharu Gotouge",
    category: "Aksi Fantasi",
    isAvailable: false
  },
  {
    id: 3,
    title: "Firefly Wedding",
    author: "Oreco Tachibana",
    category: "Romansa Fantasi",
    isAvailable: true
  },
  {
    id: 4,
    title: "Horimiya",
    author: "HERO & Daisuke Hagiwara",
    category: "Romansa Sekolah",
    isAvailable: true
  },
  {
    id: 5,
    title: "Tokyo Ghoul",
    author: "Sui Ishida",
    category: "Horor Gelap",
    isAvailable: false
  },
  {
    id: 6,
    title: "Chainsaw Man",
    author: "Tatsuki Fujimoto",
    category: "Aksi Horor",
    isAvailable: true
  }
];

export default function CatalogPage() {
  return (
    <main className="bg-white text-gray-900 min-h-screen">
      <Header />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Katalog Koleksi Digital
          </h1>

          <Button label="Jelajahi Koleksi" variant="secondary" />
        </div>

        {/* Grid responsif: 1 / 2 / 3 / 4 kolom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {catalogData.map((book) => (
            <BookCard
              key={book.id}
              title={book.title}
              author={book.author}
              category={book.category}
              isAvailable={book.isAvailable}
            />
          ))}
        </div>

      </section>
    </main>
  );
}