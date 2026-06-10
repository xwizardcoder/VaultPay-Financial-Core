"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      cardNumber: "",
      expiry: "",
      cvc: "",
      zip: "",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    await new Promise((resolve) =>
      setTimeout(resolve, 2500)
    );

    router.push("/payment/success");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-xl p-8">
          <div className="mb-8">
            <p className="text-sm font-medium text-blue-600 uppercase tracking-wider">
              Stripe Test Mode
            </p>

            <h1 className="text-3xl font-bold text-slate-900 mt-2">
              Secure Checkout
            </h1>

            <p className="text-slate-500 mt-2">
              Complete your payment using Stripe
              test card details.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-8">
            <h3 className="font-semibold text-blue-700">
              Test Card Details
            </h3>

            <div className="mt-3 space-y-1 text-sm text-slate-700">
              <p>
                Card Number:
                4242 4242 4242 4242
              </p>

              <p>
                Expiry:
                Any future date
              </p>

              <p>
                CVC:
                Any 3 digits
              </p>

              <p>
                ZIP:
                Any ZIP code
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Card Number
              </label>

              <input
                type="text"
                placeholder="4242 4242 4242 4242"
                value={
                  formData.cardNumber
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    cardNumber:
                      e.target.value,
                  })
                }
                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Expiry Date
                </label>

                <input
                  type="text"
                  placeholder="MM/YY"
                  value={
                    formData.expiry
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      expiry:
                        e.target.value,
                    })
                  }
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  CVC
                </label>

                <input
                  type="text"
                  placeholder="123"
                  value={formData.cvc}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      cvc:
                        e.target.value,
                    })
                  }
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                ZIP Code
              </label>

              <input
                type="text"
                placeholder="10001"
                value={formData.zip}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    zip:
                      e.target.value,
                  })
                }
                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                bg-blue-600
                hover:bg-blue-700
                text-white
                py-4
                rounded-2xl
                font-semibold
                transition
                disabled:bg-slate-400
                disabled:cursor-not-allowed
                flex
                justify-center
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

                  Processing Payment...
                </>
              ) : (
                "Pay Now"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}