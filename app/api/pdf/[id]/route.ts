import { readFile } from "node:fs/promises";
import path from "node:path";
import booksData from "../../../../data/books.json";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const book = booksData.find((b) => String(b.id) === id);

  if (!book) {
    return new Response("Not found", { status: 404 });
  }

  // Tolak jika alamat PDF dibuka langsung di tab browser
  const dest = request.headers.get("sec-fetch-dest");
  if (dest === "document") {
    return new Response("This file can only be read inside Manga Vault.", {
      status: 403,
    });
  }

  const filePath = path.join(
    process.cwd(),
    "private-pdfs",
    path.basename(book.pdf)
  );

  try {
    const file = await readFile(filePath);
    return new Response(file as unknown as BodyInit, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline",
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("PDF not found", { status: 404 });
  }
}