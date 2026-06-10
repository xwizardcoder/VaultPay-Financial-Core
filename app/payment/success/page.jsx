export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="bg-white border border-slate-200 rounded-[32px] shadow-xl overflow-hidden">
          <div className="relative bg-gradient-to-r from-emerald-600 to-green-500 p-10 text-white">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur flex items-center justify-center mb-6">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              <p className="uppercase tracking-[0.3em] text-sm text-green-100">
                Payment Completed
              </p>

              <h1 className="text-4xl md:text-5xl font-bold mt-3">
                Payment Successful
              </h1>

              <p className="mt-4 text-green-100 max-w-lg">
                Your invoice payment has been processed
                successfully. A confirmation has been
                recorded and your account has been updated.
              </p>
            </div>
          </div>

          <div className="p-8 md:p-10">
            <div className="grid md:grid-cols-3 gap-5 mb-8">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                <p className="text-sm text-slate-500">
                  Status
                </p>

                <h3 className="text-lg font-semibold text-emerald-600 mt-2">
                  Paid
                </h3>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                <p className="text-sm text-slate-500">
                  Processing
                </p>

                <h3 className="text-lg font-semibold text-slate-900 mt-2">
                  Completed
                </h3>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                <p className="text-sm text-slate-500">
                  Confirmation
                </p>

                <h3 className="text-lg font-semibold text-slate-900 mt-2">
                  Sent
                </h3>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-center">
              <p className="text-emerald-700 font-medium">
                Thank you for your payment. Your invoice
                has been successfully settled.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}