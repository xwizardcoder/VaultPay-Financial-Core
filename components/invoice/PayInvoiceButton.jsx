"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PayInvoiceButton({
  invoice,
}) {
  const [loading, setLoading] =
    useState(false);

  const router = useRouter();

  const handlePayment = () => {
    if (loading) return;

    setLoading(true);

    router.push("/payment/checkout");
  };

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className="
        bg-blue-600
        hover:bg-blue-700
        text-white
        px-6
        py-3
        rounded-xl
        font-semibold
        transition
        disabled:bg-slate-400
        disabled:cursor-not-allowed
        flex
        items-center
        gap-3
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

          Redirecting...
        </>
      ) : (
        `Pay $${invoice.amount}`
      )}
    </button>
  );
}