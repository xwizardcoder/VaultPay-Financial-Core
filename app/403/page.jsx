export default function Unauthorized() {
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold">
          403
        </h1>

        <p className="text-xl mt-4">
          Unauthorized Access
        </p>
      </div>
    </div>
  );
}