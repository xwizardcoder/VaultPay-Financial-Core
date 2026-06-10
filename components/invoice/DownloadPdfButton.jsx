"use client";

import { useState } from "react";

export default function DownloadPdfButton({
  invoiceId,
}) {
  const [loading, setLoading] =
    useState(false);

  const handleDownload =
    async () => {
      try {
        setLoading(true);

        // Simulate backend latency
        await new Promise((resolve) =>
          setTimeout(resolve, 1500)
        );

        const content = `
Invoice #${invoiceId}

Billing Portal

Thank you for your business.

Invoice ID: ${invoiceId}

Status: Generated Successfully
`;

        const blob = new Blob(
          [content],
          {
            type: "application/pdf",
          }
        );

        const url =
          window.URL.createObjectURL(
            blob
          );

        const link =
          document.createElement("a");

        link.href = url;

        link.download = `invoice-${invoiceId}.pdf`;

        document.body.appendChild(
          link
        );

        link.click();

        document.body.removeChild(
          link
        );

        window.URL.revokeObjectURL(
          url
        );
      } catch (error) {
        console.error(error);

        alert(
          "Unable to download invoice"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className="
        bg-green-600
        hover:bg-green-700
        text-white
        px-6
        py-3
        rounded-lg
        font-medium
        disabled:bg-gray-400
        disabled:cursor-not-allowed
        flex items-center gap-3
      "
    >
      {loading ? (
        <>
          <svg
            className="animate-spin h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              className="opacity-25"
            />

            <path
              fill="currentColor"
              className="opacity-75"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>

          Downloading...
        </>
      ) : (
        "Download PDF"
      )}
    </button>
  );
}