"use client";

import Link from "next/link";
import { useState } from "react";

export default function InvoiceTable({
  invoices,
  basePath,
}) {
  const [search, setSearch] =
    useState("");

  const filteredInvoices =
    invoices.filter((invoice) =>
      invoice.invoiceNo
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="bg-white rounded-2xl shadow-sm border">
      <div className="p-6 border-b">
        <input
          type="text"
          placeholder="Search Invoice..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full border rounded-lg p-3"
        />
      </div>

      <table className="w-full">
        <thead>
          <tr className="bg-slate-50">
            <th className="p-4 text-left">
              Invoice
            </th>

            <th className="p-4 text-left">
              Client
            </th>

            <th className="p-4 text-left">
              Amount
            </th>

            <th className="p-4 text-left">
              Status
            </th>

            <th className="p-4 text-left">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {filteredInvoices.map(
            (invoice) => (
              <tr
                key={invoice.id}
                className="border-t"
              >
                <td className="p-4">
                  {invoice.invoiceNo}
                </td>

                <td className="p-4">
                  {invoice.client}
                </td>

                <td className="p-4">
                  ${invoice.amount}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      invoice.status ===
                      "Paid"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {invoice.status}
                  </span>
                </td>

                <td className="p-4">
                  <Link
                    href={`${basePath}/${invoice.id}`}
                    className="text-blue-600 font-medium"
                  >
                    View
                  </Link>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>

      {filteredInvoices.length ===
        0 && (
        <div className="text-center py-10 text-gray-500">
          No invoices found
        </div>
      )}
    </div>
  );
}