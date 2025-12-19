import CourseOptionsClient from "./CourseOptionsClient";

export default async function CourseOptionsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const courseName = slug.split("-").join(" ");
  const isCombinedScience = slug === "combined-science";

  return (
    <main className="min-h-screen px-6 py-20 bg-gray-50">
      <h1 className="text-4xl font-bold text-gray-900 mb-2 capitalize">
        {courseName}
      </h1>

      <p className="text-gray-700 text-lg mb-10">
        Select your class frequency and learning mode.
      </p>

      <CourseOptionsClient
        courseName={courseName}
        isCombinedScience={isCombinedScience}
      />
    </main>
  );
}
