import Link from "next/link";
export default function CoursesPage() {
  const courses = [
  { title: "Mathematics", grades: "Grades 6–12", slug: "mathematics" },
  { title: "Physics", grades: "Grades 6–12", slug: "physics" },
  { title: "Chemistry", grades: "Grades 6–12", slug: "chemistry" },
  { title: "Biology", grades: "Grades 6–12", slug: "biology" },
  { title: "Combined Science", grades: "Grades 6–10", slug: "combined-science" },
];


  return (
    <main className="min-h-screen px-6 py-20 bg-gray-50">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Courses
      </h1>

      <p className="text-gray-700 text-lg mb-12 max-w-2xl">
        Choose your subject, class frequency, and learning mode.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl">
        {courses.map((course) => (
          <div
            key={course.title}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {course.title}
            </h2>

            <p className="text-gray-600 mb-4">
              {course.grades}
            </p>

            <Link
            href={`/courses/${course.slug}`}
            className="text-blue-600 font-medium hover:underline"
            >
            View options →
            </Link>

          </div>
        ))}
      </div>
    </main>
  );
}
