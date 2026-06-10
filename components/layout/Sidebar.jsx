"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Sidebar() {
  const { role, logout } = useAuth();

  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <aside className="w-72 bg-slate-950 text-white min-h-screen border-r border-slate-800 flex flex-col">
      <div className="px-8 py-8 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-lg">
            BP
          </div>

          <div>
            <h1 className="text-xl font-bold">
              Billing Portal
            </h1>

            <p className="text-xs text-slate-400">
              Invoice Management
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 pt-6">
        <div className="bg-slate-800 rounded-xl px-4 py-3">
          <p className="text-xs text-slate-400 uppercase tracking-wider">
            Logged in as
          </p>

          <p className="font-semibold mt-1">
            {role}
          </p>
        </div>
      </div>

      <nav className="flex-1 p-6">
        <div className="space-y-2">
          {role === "ADMIN" && (
            <>
              <Link
                href="/admin/dashboard"
                className="flex items-center px-4 py-3 rounded-xl hover:bg-slate-800 transition-all duration-200 font-medium"
              >
                Dashboard
              </Link>

              <Link
                href="/admin/invoices"
                className="flex items-center px-4 py-3 rounded-xl hover:bg-slate-800 transition-all duration-200 font-medium"
              >
                Invoices
              </Link>
            </>
          )}

          {role === "CLIENT" && (
            <>
              <Link
                href="/client/dashboard"
                className="flex items-center px-4 py-3 rounded-xl hover:bg-slate-800 transition-all duration-200 font-medium"
              >
                Dashboard
              </Link>

              <Link
                href="/client/invoices"
                className="flex items-center px-4 py-3 rounded-xl hover:bg-slate-800 transition-all duration-200 font-medium"
              >
                My Invoices
              </Link>
            </>
          )}
        </div>
      </nav>

      <div className="p-6 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 transition-all duration-200 py-3 rounded-xl font-medium"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}