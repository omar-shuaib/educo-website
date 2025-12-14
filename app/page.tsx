export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 max-w-3xl">
          Book Your Free Demo Class Now!
        </h1>

        <p className="mt-4 text-lg text-gray-600 max-w-2xl">
          Personalized online tuition for Grades 6–12 in Mathematics, Physics,
          Chemistry, Biology and Integrated Science.
        </p>

        <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition">
          Register Now
        </button>

        <p className="mt-6 text-gray-700 text-sm">
          Call / WhatsApp: <span className="font-semibold">+91 88847 57524</span>
        </p>
      </section>
    </main>
  );
}
