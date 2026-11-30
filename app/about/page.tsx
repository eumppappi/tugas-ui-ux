const values = [
  {
    title: "Curated collection",
    body: "Every title is selected and grouped by genre, so readers find the right story instead of a pile of data.",
  },
  {
    title: "Effortless access",
    body: "A responsive interface and consistent navigation keep the catalog comfortable on phones and laptops alike.",
  },
  {
    title: "Friendly to every reader",
    body: "High color contrast and accessible labels ensure readers with visual impairments can use every service.",
  },
];

const services = [
  {
    title: "E-Book Lending",
    body: "Borrow any title marked Available in digital form and read it anytime.",
  },
  {
    title: "Collection Reservations",
    body: "Reserve a title that is currently borrowed and get your turn when it returns.",
  },
  {
    title: "Catalog Search",
    body: "Search by title, author, or genre with a search box that forgives extra spaces and letter case.",
  },
  {
    title: "Librarian Support",
    body: "Ask for reading recommendations or help with borrowing on the Contact & Help page.",
  },
];

const hours = [
  { day: "Monday – Friday", time: "08:00 – 16:00" },
  { day: "Saturday", time: "09:00 – 13:00" },
  { day: "Sunday & holidays", time: "Closed (catalog stays online)" },
];

const faq = [
  {
    q: "Who can borrow?",
    a: "All registered readers can borrow from the Manga Vault digital collection.",
  },
  {
    q: "How long is the loan period?",
    a: "A title can be borrowed for 7 days and renewed as long as no other reader has reserved it.",
  },
  {
    q: "What is the difference between Available and Borrowed?",
    a: "Available means you can borrow it right away. Borrowed means another reader has it, but you can reserve it.",
  },
];

export default function AboutPage() {
  return (
    <main className="text-gray-900">
      <section className="bg-gradient-to-r from-blue-950 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            About & Services
          </h1>
          <p className="mt-3 text-blue-100 max-w-2xl">
            Get to know Manga Vault and the services you can use.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">About Manga Vault</h2>
        <p className="text-gray-700 max-w-3xl mb-2">
          Manga Vault is a special digital library that manages and preserves a
          manga collection. Unlike a general library, our focus is narrow and
          deep: one collection area, cared for closely, from psychological
          thrillers to school romance.
        </p>
        <p className="text-gray-700 max-w-3xl mb-8">
          Our goal is simple: make manga easy to find, easy to borrow, and
          comfortable to read for everyone.
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v) => (
            <li key={v.title} className="bg-white border border-gray-300 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-bold text-blue-800 mb-1">{v.title}</h3>
              <p className="text-sm text-gray-700">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Services</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((s) => (
              <li key={s.title} className="bg-white border border-gray-300 rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{s.title}</h3>
                <p className="text-sm text-gray-700">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Opening Hours</h2>
        <div className="max-w-xl bg-white border border-gray-300 rounded-lg shadow-sm divide-y divide-gray-200">
          {hours.map((h) => (
            <div key={h.day} className="flex flex-wrap justify-between gap-2 px-5 py-4">
              <span className="font-semibold text-gray-900">{h.day}</span>
              <span className="text-gray-700">{h.time}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
        <div className="max-w-3xl space-y-3">
          {faq.map((f) => (
            <details key={f.q} className="bg-white border border-gray-300 rounded-lg p-4">
              <summary className="cursor-pointer font-semibold text-gray-900">{f.q}</summary>
              <p className="mt-2 text-gray-700">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}