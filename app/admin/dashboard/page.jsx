"use client";

import RoleGuard from "@/components/auth/RoleGuard";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import StatsCard from "@/components/dashboard/StatsCard";
import ClientTable from "@/components/dashboard/ClientTable";

import { clients } from "@/data/clients";

export default function AdminDashboard() {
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
                  Admin Workspace
                </p>

                <h1 className="text-4xl md:text-5xl font-bold mt-3">
                  Dashboard Overview
                </h1>

                <p className="mt-4 text-slate-300 max-w-2xl">
                  Monitor revenue, manage clients,
                  create invoices, and track business
                  performance from one centralized
                  platform.
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 mb-8">
              <StatsCard
                title="Total Revenue"
                value="$120,000"
                subtitle="+18% this month"
              />

              <StatsCard
                title="Clients"
                value="3"
                subtitle="Active accounts"
              />

              <StatsCard
                title="Invoices"
                value="10"
                subtitle="Across all clients"
              />
            </div>

            <div className="grid gap-6 lg:grid-cols-3 mb-8">
              <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
                <p className="text-sm font-medium text-slate-500">
                  Revenue Summary
                </p>

                <h2 className="text-4xl font-bold text-slate-900 mt-3">
                  $120,000
                </h2>

                <p className="text-green-600 font-medium mt-2">
                  +18% growth compared to last month
                </p>

                <div className="mt-8 h-40 rounded-2xl bg-slate-100 flex items-center justify-center">
                  <p className="text-slate-400">
                    Revenue Analytics Preview
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
                <p className="text-sm font-medium text-slate-500">
                  Quick Summary
                </p>

                <div className="space-y-6 mt-8">
                  <div>
                    <p className="text-sm text-slate-500">
                      Active Clients
                    </p>

                    <h3 className="text-3xl font-bold mt-1">
                      3
                    </h3>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">
                      Outstanding Invoices
                    </p>

                    <h3 className="text-3xl font-bold mt-1">
                      4
                    </h3>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">
                      Collection Rate
                    </p>

                    <h3 className="text-3xl font-bold mt-1">
                      92%
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-8 py-6 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">
                  Client Management
                </h2>

                <p className="text-slate-500 mt-1">
                  View and manage all registered
                  clients and billing activity.
                </p>
              </div>

              <ClientTable clients={clients} />
            </div>
          </div>
        </main>
      </div>
    </RoleGuard>
  );
}