export default function CancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="bg-white p-8 rounded-2xl shadow">
        <h1 className="text-3xl font-bold text-red-600">
          Payment Cancelled
        </h1>

        <p className="mt-3 text-gray-600">
          No payment was processed.
        </p>
      </div>
    </div>
  );
}