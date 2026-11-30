import Link from "next/link";

const contacts = [
  {
    title: "Email",
    body: "mangavault@gmail.com",
    href: "mailto:mangavault@gmail.com",
    note: "We reply within one working day.",
  },
  {
    title: "WhatsApp",
    body: "0812-2101-2345",
    href: "https://wa.me/6281221012345",
    note: "Available during support hours.",
  },
  {
    title: "Online service",
    body: "Catalog open 24 hours",
    href: "",
    note: "Read any title in your browser, anytime.",
  },
];

const quickHelp = [
  {
    title: "Find a title",
    body: "Search by title, author, or genre in the Digital Catalog.",
    href: "/catalog",
    cta: "Open Digital Catalog",
  },
  {
    title: "Learn how it works",
    body: "See our services, support hours, and frequently asked questions.",
    href: "/about",
    cta: "Open About & Services",
  },
];

export default function ContactPage() {
  return (
    <main className="text-gray-900">
      <section className="bg-gradient-to-r from-blue-950 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Contact & Help
          </h1>
          <p className="mt-3 text-blue-100 max-w-2xl">
            Need help finding or reading a title? Reach out to our
            librarians. We are happy to help.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contacts.map((c) => (
            <li
              key={c.title}
              className="bg-white border border-gray-300 rounded-lg p-6 shadow-sm"
            >
              <p className="text-sm font-semibold text-gray-700">{c.title}</p>
              {c.href ? (
                <a
                  href={c.href}
                  className="block mt-1 text-lg font-bold text-blue-800 underline hover:text-blue-900 break-words"
                >
                  {c.body}
                </a>
              ) : (
                <p className="mt-1 text-lg font-bold text-gray-900">{c.body}</p>
              )}
              <p className="mt-3 text-sm text-gray-700">{c.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Help</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {quickHelp.map((q) => (
              <li
                key={q.title}
                className="bg-white border border-gray-300 rounded-lg p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-1">{q.title}</h3>
                <p className="text-sm text-gray-700 mb-4">{q.body}</p>
                <Link
                  href={q.href}
                  className="inline-block bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
                >
                  {q.cta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}