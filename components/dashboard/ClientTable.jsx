export default function ClientTable({ clients }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold">
          All Clients
        </h2>
      </div>

      <table className="w-full">
        <thead>
          <tr className="bg-slate-50">
            <th className="p-4 text-left">
              Client
            </th>

            <th className="p-4 text-left">
              Email
            </th>

            <th className="p-4 text-left">
              Total Invoices
            </th>
          </tr>
        </thead>

        <tbody>
          {clients.map((client) => (
            <tr
              key={client.id}
              className="border-t"
            >
              <td className="p-4">
                {client.name}
              </td>

              <td className="p-4">
                {client.email}
              </td>

              <td className="p-4">
                {client.totalInvoices}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}