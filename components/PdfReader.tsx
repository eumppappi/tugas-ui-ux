"use client";

import { useEffect, useState } from "react";

interface PdfReaderProps {
  title: string;
  pdf: string;
}

export default function PdfReader({ title, pdf }: PdfReaderProps) {
  const [status, setStatus] = useState<"checking" | "ready" | "missing">("checking");

  useEffect(() => {
    let cancelled = false;
    fetch(pdf, { method: "HEAD" })
      .then((res) => {
        if (!cancelled) setStatus(res.ok ? "ready" : "missing");
      })
      .catch(() => {
        if (!cancelled) setStatus("missing");
      });
    return () => {
      cancelled = true;
    };
  }, [pdf]);

  if (status === "checking") {
    return (
      <div
        aria-busy="true"
        className="w-full h-[80vh] bg-gray-200 rounded-lg animate-pulse"
      />
    );
  }

  if (status === "missing") {
    return (
      <div
        role="status"
        className="text-center py-16 px-6 bg-white border border-gray-300 rounded-lg"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          This PDF has not been added yet
        </h2>
        <p className="text-gray-700 max-w-xl mx-auto">
          Place the file at <code className="font-mono text-sm bg-gray-100 px-1.5 py-0.5 rounded">public{pdf}</code>{" "}
          and refresh this page.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-4">
        <a
          href={pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
        >
          Open in new tab
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a
          href={pdf}
          download
          className="inline-block border border-gray-400 text-gray-900 hover:bg-gray-100 text-sm font-semibold px-4 py-2 rounded-lg transition"
        >
          Download PDF
        </a>
      </div>

      <iframe
        src={`${pdf}#view=FitH`}
        title={`${title} PDF reader`}
        className="w-full h-[80vh] bg-white border border-gray-300 rounded-lg"
      />

      <p className="text-sm text-gray-700 mt-3">
        If the PDF does not appear on your phone, use Open in new tab.
      </p>
    </div>
  );
}