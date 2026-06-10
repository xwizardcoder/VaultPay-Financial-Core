"use client";

import { useState } from "react";

export default function CreateInvoiceForm() {
  const [formData, setFormData] = useState({
    client: "",
    amount: "",
    dueDate: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    const existingInvoices =
      JSON.parse(
        localStorage.getItem("customInvoices")
      ) || [];

    const newInvoice = {
      id: Date.now(),
      userId: 2,
      invoiceNo: `INV-${Date.now()}`,
      client: formData.client,
      amount: Number(formData.amount),
      status: "Pending",
      dueDate: formData.dueDate,
    };

    localStorage.setItem(
      "customInvoices",
      JSON.stringify([
        ...existingInvoices,
        newInvoice,
      ])
    );

    alert("Invoice Created Successfully");

    setFormData({
      client: "",
      amount: "",
      dueDate: "",
    });

    setLoading(false);

    window.location.reload();
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Create New Invoice
        </h2>

        <p className="text-slate-500 mt-2">
          Generate and assign invoices to clients.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Client Name
          </label>

          <input
            type="text"
            required
            placeholder="Enter client name"
            value={formData.client}
            onChange={(e) =>
              setFormData({
                ...formData,
                client: e.target.value,
              })
            }
            className="w-full border border-slate-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Amount
          </label>

          <input
            type="number"
            required
            placeholder="Enter invoice amount"
            value={formData.amount}
            onChange={(e) =>
              setFormData({
                ...formData,
                amount: e.target.value,
              })
            }
            className="w-full border border-slate-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Due Date
          </label>

          <input
            type="date"
            required
            value={formData.dueDate}
            onChange={(e) =>
              setFormData({
                ...formData,
                dueDate: e.target.value,
              })
            }
            className="w-full border border-slate-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-semibold transition disabled:opacity-50"
        >
          {loading
            ? "Creating Invoice..."
            : "Create Invoice"}
        </button>
      </form>
    </div>
  );
}