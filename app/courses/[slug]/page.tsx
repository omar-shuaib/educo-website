export default async function CourseOptionsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const courseName = slug.split("-").join(" ");

  const isCombinedScience = slug === "combined-science";

  const frequencies = isCombinedScience
    ? [
        { label: "12 classes / month", value: 12 },
        { label: "24 classes / month", value: 24 },
      ]
    : [
        { label: "8 classes / month", value: 8 },
        { label: "16 classes / month", value: 16 },
        { label: "20 classes / month", value: 20 },
      ];

  return (
    <main className="min-h-screen px-6 py-20 bg-gray-50">
      <h1 className="text-4xl font-bold text-gray-900 mb-2 capitalize">
        {courseName}
      </h1>

      <p className="text-gray-700 text-lg mb-10">
        Select how many classes you want per month.
      </p>

      <div className="grid gap-4 max-w-md">
        {frequencies.map((freq) => (
          <button
            key={freq.value}
            className="w-full bg-white border border-gray-300 rounded-lg px-6 py-4 text-left hover:border-blue-600 hover:bg-blue-50 transition"
          >
            <span className="font-semibold text-gray-900">
              {freq.label}
            </span>
          </button>
        ))}
      </div>
    </main>
  );
}
