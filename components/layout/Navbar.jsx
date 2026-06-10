"use client";

import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { role } = useAuth();

  return (
    <header className="bg-white border-b border-slate-200 px-6 md:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Billing Portal
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Manage invoices, payments, and clients efficiently
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex flex-col items-end">
          <p className="text-sm font-medium text-slate-900">
            Welcome Back
          </p>

          <p className="text-xs text-slate-500">
            Billing Management System
          </p>
        </div>

        <div
          className={`px-4 py-2 rounded-xl text-sm font-semibold ${
            role === "ADMIN"
              ? "bg-purple-100 text-purple-700"
              : "bg-blue-100 text-blue-700"
          }`}
        >
          {role}
        </div>
      </div>
    </header>
  );
}