"use client";

import { useParams } from "next/navigation";

import RoleGuard from "@/components/auth/RoleGuard";
import InvoiceDetail from "@/components/invoice/InvoiceDetail";
import { invoices } from "@/data/invoices";

export default function InvoicePage() {
  const params = useParams();

  const invoice = invoices.find(
    (item) => item.id === Number(params.id)
  );

  return (
    <RoleGuard allowedRole="CLIENT">
      {!invoice ? (
        <div className="min-h-screen flex items-center justify-center bg-slate-100">
          <div className="bg-white p-8 rounded-2xl shadow-sm border">
            <h1 className="text-2xl font-bold text-red-600">
              Invoice Not Found
            </h1>

            <p className="text-gray-500 mt-2">
              The invoice you are looking for does not exist.
            </p>
          </div>
        </div>
      ) : (
        <div className="min-h-screen bg-slate-100 p-8">
          <InvoiceDetail invoice={invoice} />
        </div>
      )}
    </RoleGuard>
  );
}