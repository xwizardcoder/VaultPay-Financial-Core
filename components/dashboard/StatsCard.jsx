export default function StatsCard({
  title,
  value,
  subtitle,
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border hover:shadow-lg transition">
      <p className="text-gray-500 text-sm">
        {title}
      </p>

      <h2 className="text-3xl font-bold mt-2">
        {value}
      </h2>

      {subtitle && (
        <p className="text-sm text-green-600 mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}