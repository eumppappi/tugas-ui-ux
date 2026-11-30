import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Manga Vault",
  description: "A digital manga library to borrow and read your favorite series.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />

        <div className="flex-1">{children}</div>

        <footer className="bg-gray-900 text-gray-300 text-center py-6 px-4 text-sm border-t border-gray-800">
         <p>© 2026 Manga Vault. All rights reserved.</p>
          <p className="mt-1 text-gray-400">Cover images © their respective publishers.</p>
        </footer>
      </body>
    </html>
  );
}
