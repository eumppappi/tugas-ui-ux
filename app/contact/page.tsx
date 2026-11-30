"use client";

import { useState } from "react";

const contacts = [
  { title: "Email", body: "mangavault@gmail.com", href: "mailto:mangavault@gmail.com" },
  { title: "WhatsApp", body: "0812-2101-2345", href: "https://wa.me/6281221012345" },
  { title: "Online service", body: "The catalog is open 24 hours", href: "" },
];

const inputClass =
  "w-full px-4 py-3 text-sm bg-white border border-gray-400 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setName(String(data.get("name") ?? "").trim());
    setSent(true);
    form.reset();
  };

  return (
    <main className="text-gray-900">
      <section className="bg-gradient-to-r from-blue-950 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Contact & Help
          </h1>
          <p className="mt-3 text-blue-100 max-w-2xl">
            Need help finding or borrowing a title? Reach out to our
            librarians. We are happy to help.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <ul className="space-y-4">
            {contacts.map((c) => (
              <li key={c.title} className="bg-white border border-gray-300 rounded-lg p-5 shadow-sm">
                <p className="text-sm font-semibold text-gray-700">{c.title}</p>
                {c.href ? (
                  <a href={c.href} className="text-lg font-bold text-blue-800 underline hover:text-blue-900">
                    {c.body}
                  </a>
                ) : (
                  <p className="text-lg font-bold text-gray-900">{c.body}</p>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Send a Message</h2>

          {sent && (
            <div
              role="status"
              className="mb-6 bg-green-50 border border-green-800 text-green-900 rounded-lg p-4"
            >
              Thank you{name ? `, ${name}` : ""}! We have received your message
              and a librarian will reply shortly.
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="bg-white border border-gray-300 rounded-lg shadow-sm p-6 space-y-5"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-1">
                Name
              </label>
              <input id="name" name="name" type="text" required placeholder="Your full name" className={inputClass} />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-1">
                Email
              </label>
              <input id="email" name="email" type="email" required placeholder="name@email.com" className={inputClass} />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Write your question or collection request..."
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-lg transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}