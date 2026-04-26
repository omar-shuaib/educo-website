"use client";

import { useRouter } from "next/navigation";

export default function CoursesPage() {
  const router = useRouter();

  const courses = [
    {
      slug: "mathematics",
      title: "Mathematics",
      desc: "Algebra, calculus, and problem solving",
      grades: "Grades 6–12",
    },
    {
      slug: "physics",
      title: "Physics",
      desc: "Concepts, numericals, and problem solving",
      grades: "Grades 6–12",
    },
    {
      slug: "chemistry",
      title: "Chemistry",
      desc: "Organic, inorganic, and physical chemistry",
      grades: "Grades 6–12",
    },
    {
      slug: "biology",
      title: "Biology",
      desc: "Theory, diagrams, and application",
      grades: "Grades 6–12",
    },
    {
      slug: "combined-science",
      title: "Combined Science",
      desc: "Physics, chemistry, and biology basics",
      grades: "Grades 6–10",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 px-10 py-16 text-gray-900">
      <h1 className="text-4xl font-bold mb-4">
        Courses
      </h1>

      <p className="text-gray-600 mb-12">
        Choose your subject to continue
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {courses.map((c) => (
          <button
            key={c.slug}
            onClick={() => router.push(`/courses/${c.slug}`)}
            className="text-left bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition hover:scale-[1.02]"
          >
            <h2 className="text-2xl font-semibold mb-2">
              {c.title}
            </h2>

            <p className="text-gray-600 mb-2">
              {c.grades}
            </p>

            <p className="text-gray-500 text-sm">
              {c.desc}
            </p>
          </button>
        ))}
      </div>
    </main>
  );
}