"use client";

import RoleGuard from "@/components/auth/RoleGuard";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

import InvoiceTable from "@/components/invoice/InvoiceTable";
import CreateInvoiceForm from "@/components/invoice/CreateInvoiceForm";

import { invoices } from "@/data/invoices";

export default function AdminInvoicesPage() {
  return (
    <RoleGuard allowedRole="ADMIN">
      <div className="flex">
        <Sidebar />

        <main className="flex-1 min-h-screen bg-slate-50">
          <Navbar />

          <div className="p-6 md:p-8">
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-[32px] p-8 md:p-10 text-white shadow-xl mb-8 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />

              <div className="relative z-10">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                  Invoice Management
                </p>

                <h1 className="text-4xl md:text-5xl font-bold mt-3">
                  Manage Invoices
                </h1>

                <p className="mt-4 text-slate-300 max-w-2xl">
                  Create new invoices, monitor payment
                  status, track outstanding balances,
                  and manage billing operations from
                  one centralized workspace.
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 mb-8">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <p className="text-sm text-slate-500">
                  Total Invoices
                </p>

                <h2 className="text-3xl font-bold mt-2 text-slate-900">
                  {invoices.length}
                </h2>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <p className="text-sm text-slate-500">
                  Paid Invoices
                </p>

                <h2 className="text-3xl font-bold mt-2 text-green-600">
                  {
                    invoices.filter(
                      (invoice) =>
                        invoice.status ===
                        "Paid"
                    ).length
                  }
                </h2>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <p className="text-sm text-slate-500">
                  Pending Invoices
                </p>

                <h2 className="text-3xl font-bold mt-2 text-amber-600">
                  {
                    invoices.filter(
                      (invoice) =>
                        invoice.status ===
                        "Pending"
                    ).length
                  }
                </h2>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <p className="text-sm text-slate-500">
                  Total Value
                </p>

                <h2 className="text-3xl font-bold mt-2 text-slate-900">
                  $
                  {invoices.reduce(
                    (sum, invoice) =>
                      sum + invoice.amount,
                    0
                  )}
                </h2>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-8">
              <div className="px-8 py-6 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">
                  Create Invoice
                </h2>

                <p className="text-slate-500 mt-1">
                  Generate and send new invoices
                  to clients.
                </p>
              </div>

              <div className="p-8">
                <CreateInvoiceForm />
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-8 py-6 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">
                  Invoice Directory
                </h2>

                <p className="text-slate-500 mt-1">
                  Browse, search, and manage all
                  invoices across your organization.
                </p>
              </div>

              <InvoiceTable
                invoices={invoices}
                basePath="/admin/invoices"
              />
            </div>
          </div>
        </main>
      </div>
    </RoleGuard>
  );
}