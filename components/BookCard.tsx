import Button from "./Button";

interface BookCardProps {
  title: string;
  author: string;
  category: string;
  isAvailable: boolean;
}

export default function BookCard({
  title,
  author,
  category,
  isAvailable
}: BookCardProps) {
  return (
    <div className="flex flex-col bg-white border border-gray-300 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">

      <span className="self-start text-xs font-bold uppercase tracking-wider text-blue-800 bg-blue-50 px-2 py-1 rounded">
        {category}
      </span>

      <h3 className="text-lg font-bold text-gray-900 mt-2 mb-1">
        {title}
      </h3>

      <p className="text-sm text-gray-700 mb-4">
        Penulis: {author}
      </p>

      <div className="flex justify-between items-center border-t border-gray-100 pt-3 mt-auto">
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
          isAvailable
            ? "bg-green-800 text-white"
            : "bg-red-800 text-white"
        }`}>
          {isAvailable ? "Tersedia" : "Dipinjam"}
        </span>

        <Button
          label={isAvailable ? "Pinjam E-Book" : "Reservasi"}
        />
      </div>

    </div>
  );
}