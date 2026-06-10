"use client";

import RoleGuard from "@/components/auth/RoleGuard";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

import StatsCard from "@/components/dashboard/StatsCard";

import { invoices } from "@/data/invoices";

export default function ClientDashboard() {
  const myInvoices = invoices.filter(
    (invoice) => invoice.userId === 2
  );

  const outstandingInvoices =
    myInvoices.filter(
      (invoice) =>
        invoice.status === "Pending"
    );

  const outstandingAmount =
    outstandingInvoices.reduce(
      (sum, invoice) =>
        sum + invoice.amount,
      0
    );

  const paidInvoices =
    myInvoices.filter(
      (invoice) =>
        invoice.status === "Paid"
    );

  return (
    <RoleGuard allowedRole="CLIENT">
      <div className="flex">
        <Sidebar />

        <main className="flex-1 min-h-screen bg-slate-100">
          <Navbar />

          <div className="p-6 md:p-8">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white mb-8 shadow-lg">
              <p className="text-blue-100 text-sm font-medium uppercase tracking-wider">
                Client Portal
              </p>

              <h1 className="text-3xl md:text-4xl font-bold mt-2">
                Welcome Back
              </h1>

              <p className="mt-3 text-blue-100 max-w-2xl">
                Track your invoices, monitor outstanding
                payments, and manage your billing activity
                from a single dashboard.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              <StatsCard
                title="Outstanding Balance"
                value={`$${outstandingAmount}`}
                subtitle="Pending payments"
              />

              <StatsCard
                title="Outstanding Invoices"
                value={
                  outstandingInvoices.length
                }
                subtitle="Require attention"
              />

              <StatsCard
                title="Paid Invoices"
                value={paidInvoices.length}
                subtitle="Successfully paid"
              />
            </div>

            <div className="mt-8 bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
              <h2 className="text-xl font-semibold text-slate-900">
                Billing Overview
              </h2>

              <p className="text-slate-500 mt-2">
                Stay on top of your billing activity.
                Review pending invoices, download
                invoice documents, and complete
                payments securely from your account.
              </p>

              <div className="grid gap-4 md:grid-cols-3 mt-6">
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                  <p className="text-sm text-slate-500">
                    Total Invoices
                  </p>

                  <h3 className="text-2xl font-bold mt-2">
                    {myInvoices.length}
                  </h3>
                </div>

                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                  <p className="text-sm text-slate-500">
                    Pending Payments
                  </p>

                  <h3 className="text-2xl font-bold mt-2">
                    {
                      outstandingInvoices.length
                    }
                  </h3>
                </div>

                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                  <p className="text-sm text-slate-500">
                    Amount Due
                  </p>

                  <h3 className="text-2xl font-bold mt-2">
                    ${outstandingAmount}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </RoleGuard>
  );
}