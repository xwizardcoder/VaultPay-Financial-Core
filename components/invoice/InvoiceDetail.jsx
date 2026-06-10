import PayInvoiceButton from "./PayInvoiceButton";
import DownloadPdfButton from "./DownloadPdfButton";

export default function InvoiceDetail({ invoice }) {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm border p-8 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Invoice Number
            </p>

            <h1 className="text-3xl font-bold mt-2">
              {invoice.invoiceNo}
            </h1>
          </div>

          <div className="mt-4 md:mt-0">
            <span
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                invoice.status === "Paid"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {invoice.status}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Client Information */}
        <div className="bg-white rounded-2xl shadow-sm border p-6">
          <h2 className="text-xl font-semibold mb-6">
            Client Information
          </h2>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">
                Client Name
              </p>

              <p className="font-medium">
                {invoice.client}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Due Date
              </p>

              <p className="font-medium">
                {invoice.dueDate}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Invoice ID
              </p>

              <p className="font-medium">
                #{invoice.id}
              </p>
            </div>
          </div>
        </div>

        {/* Billing Summary */}
        <div className="bg-white rounded-2xl shadow-sm border p-6">
          <h2 className="text-xl font-semibold mb-6">
            Billing Summary
          </h2>

          <div className="space-y-4">
            <div className="flex justify-between">
              <span>Invoice Amount</span>

              <span className="font-semibold">
                ${invoice.amount}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Tax</span>

              <span>$0</span>
            </div>

            <div className="border-t pt-4 flex justify-between">
              <span className="font-semibold">
                Total Due
              </span>

              <span className="text-xl font-bold">
                ${invoice.amount}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white rounded-2xl shadow-sm border p-6 mt-6">
        <h2 className="text-xl font-semibold mb-6">
          Actions
        </h2>

        <div className="flex flex-wrap gap-4">
          {invoice.status !== "Paid" && (
            <PayInvoiceButton invoice={invoice} />
          )}

          <DownloadPdfButton
            invoiceId={invoice.id}
          />
        </div>
      </div>
    </div>
  );
}