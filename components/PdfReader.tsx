"use client";

import { useEffect, useState } from "react";

interface PdfReaderProps {
  id: number;
  title: string;
}

export default function PdfReader({ id, title }: PdfReaderProps) {
  const src = `/api/pdf/${id}`;
  const [status, setStatus] = useState<"checking" | "ready" | "missing">("checking");

  useEffect(() => {
    let cancelled = false;
    fetch(src, { method: "HEAD" })
      .then((res) => {
        if (!cancelled) setStatus(res.ok ? "ready" : "missing");
      })
      .catch(() => {
        if (!cancelled) setStatus("missing");
      });
    return () => {
      cancelled = true;
    };
  }, [src]);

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
          This title has not been added yet
        </h2>
        <p className="text-gray-700 max-w-xl mx-auto">
          Add the PDF to the private-pdfs folder, then refresh this page.
        </p>
      </div>
    );
  }

  return (
    <iframe
      src={`${src}#toolbar=0&navpanes=0&view=FitH`}
      title={`${title} reader`}
      className="w-full h-[80vh] bg-white border border-gray-300 rounded-lg"
    />
  );
}