"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const handleAdminLogin = () => {
    login("ADMIN");
    router.push("/admin/dashboard");
  };

  const handleClientLogin = () => {
    login("CLIENT");
    router.push("/client/dashboard");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-50">
      <div className="hidden lg:flex relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-indigo-600/10 to-transparent" />

        <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="absolute bottom-20 left-20 w-72 h-72 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-center px-20">
          <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-xl font-bold mb-8">
            BP
          </div>

          <h1 className="text-6xl font-bold leading-tight">
            Modern
            <br />
            Billing
            <br />
            Platform
          </h1>

          <p className="mt-8 text-slate-300 text-lg max-w-lg">
            Manage invoices, payments, clients, and revenue with a
            professional enterprise-grade billing experience.
          </p>

          <div className="grid grid-cols-3 gap-4 mt-14">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5">
              <p className="text-3xl font-bold">120K+</p>
              <p className="text-sm text-slate-400 mt-1">Revenue</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5">
              <p className="text-3xl font-bold">500+</p>
              <p className="text-sm text-slate-400 mt-1">Invoices</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5">
              <p className="text-3xl font-bold">99.9%</p>
              <p className="text-sm text-slate-400 mt-1">Reliability</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white border border-slate-200 rounded-[32px] shadow-xl p-8 md:p-10">
            <div className="flex justify-center mb-8 lg:hidden">
              <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
                BP
              </div>
            </div>

            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900">
                Welcome Back
              </h2>

              <p className="text-slate-500 mt-3">
                Access your billing workspace
              </p>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleAdminLogin}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-semibold transition-all duration-200 shadow-sm"
              >
                Continue as Admin
              </button>

              <button
                onClick={handleClientLogin}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold transition-all duration-200 shadow-sm"
              >
                Continue as Client
              </button>
            </div>

            <div className="mt-8 text-center">
              <p className="text-sm text-slate-500">
                Secure billing management platform
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}