"use client";

import { useParams } from "next/navigation";

import RoleGuard from "@/components/auth/RoleGuard";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import InvoiceDetail from "@/components/invoice/InvoiceDetail";

import { invoices } from "@/data/invoices";

export default function AdminInvoiceDetailPage() {
  const params = useParams();

  const invoice = invoices.find(
    (item) => item.id === Number(params.id)
  );

  return (
    <RoleGuard allowedRole="ADMIN">
      <div className="flex">
        <Sidebar />

        <main className="flex-1 min-h-screen bg-slate-50">
          <Navbar />

          {!invoice ? (
            <div className="p-6 md:p-10">
              <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-sm p-12 text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-red-50 flex items-center justify-center mb-6">
                  <span className="text-4xl">
                    ⚠️
                  </span>
                </div>

                <h1 className="text-3xl font-bold text-slate-900">
                  Invoice Not Found
                </h1>

                <p className="text-slate-500 mt-3">
                  The invoice you are looking for
                  does not exist.
                </p>
              </div>
            </div>
          ) : (
            <div className="p-6 md:p-10">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                  <div>
                    <p className="text-sm text-slate-500">
                      Invoice
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-1">
                      {invoice.invoiceNo}
                    </h1>
                  </div>

                  <span
                    className={`w-fit px-5 py-2 rounded-xl text-sm font-semibold ${
                      invoice.status === "Paid"
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {invoice.status}
                  </span>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-2">
                  <InvoiceDetail invoice={invoice} />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </RoleGuard>
  );
}