"use client";

import RoleGuard from "@/components/auth/RoleGuard";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

import { invoices } from "@/data/invoices";
import InvoiceTable from "@/components/invoice/InvoiceTable";

export default function ClientInvoicesPage() {
  const myInvoices = invoices.filter(
    (invoice) => invoice.userId === 2
  );

  const paidInvoices = myInvoices.filter(
    (invoice) => invoice.status === "Paid"
  );

  const pendingInvoices =
    myInvoices.filter(
      (invoice) =>
        invoice.status === "Pending"
    );

  const totalAmount =
    myInvoices.reduce(
      (sum, invoice) =>
        sum + invoice.amount,
      0
    );

  return (
    <RoleGuard allowedRole="CLIENT">
      <div className="flex">
        <Sidebar />

        <main className="flex-1 min-h-screen bg-slate-100">
          <Navbar />

          <div className="p-6 md:p-8">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-lg mb-8">
              <p className="text-blue-100 text-sm font-medium uppercase tracking-wider">
                Billing Center
              </p>

              <h1 className="text-3xl md:text-4xl font-bold mt-2">
                My Billing History
              </h1>

              <p className="mt-3 text-blue-100 max-w-2xl">
                View all invoices, track payment
                status, download PDF copies, and
                manage your billing activity from
                one place.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3 mb-8">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <p className="text-sm text-slate-500">
                  Total Invoices
                </p>

                <h2 className="text-3xl font-bold mt-2 text-slate-900">
                  {myInvoices.length}
                </h2>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <p className="text-sm text-slate-500">
                  Paid Invoices
                </p>

                <h2 className="text-3xl font-bold mt-2 text-green-600">
                  {paidInvoices.length}
                </h2>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <p className="text-sm text-slate-500">
                  Pending Invoices
                </p>

                <h2 className="text-3xl font-bold mt-2 text-amber-600">
                  {pendingInvoices.length}
                </h2>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Invoice Summary
                  </h2>

                  <p className="text-slate-500 mt-1">
                    Overview of your billing
                    records and payment history.
                  </p>
                </div>

                <div className="bg-slate-100 rounded-2xl px-6 py-4">
                  <p className="text-sm text-slate-500">
                    Total Invoice Value
                  </p>

                  <h3 className="text-2xl font-bold text-slate-900">
                    ${totalAmount}
                  </h3>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <InvoiceTable
                invoices={myInvoices}
                basePath="/client/invoices"
              />
            </div>
          </div>
        </main>
      </div>
    </RoleGuard>
  );
}