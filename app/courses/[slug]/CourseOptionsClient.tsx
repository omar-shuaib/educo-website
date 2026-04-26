"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function CourseOptionsClient({
  course,
}: {
  course: string;
}) {
  const router = useRouter();

  const [frequency, setFrequency] = useState<number | null>(null);
  const [mode, setMode] = useState<string | null>(null);

  const [displayPrice, setDisplayPrice] = useState(0);
  const [animate, setAnimate] = useState(false);

  // 🔥 HARD GUARD (prevents undefined from ever continuing)
  if (!course) {
    console.error("❌ COURSE IS UNDEFINED AT ENTRY");
  }

  // 🔥 PRICE LOGIC
  const price =
    frequency && mode
      ? mode === "1-1"
        ? frequency * 1000
        : frequency * 500
      : 0;

  // 🔥 ANIMATION
  useEffect(() => {
    setAnimate(true);
    setDisplayPrice(price);

    const t = setTimeout(() => setAnimate(false), 200);
    return () => clearTimeout(t);
  }, [price]);

  const handleContinue = () => {
    if (!course) {
      alert("Course missing — go back and select again");
      return;
    }

    if (!frequency || !mode) {
      alert("Select frequency and mode");
      return;
    }

    console.log("✅ COURSE BEING SENT:", course);
    console.log("➡️ FULL DATA:", {
      course,
      frequency,
      mode,
      price,
    });

    router.push(
      `/checkout?course=${encodeURIComponent(
        course
      )}&frequency=${frequency}&mode=${encodeURIComponent(mode)}`
    );
  };

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 px-8 py-16">
      {/* TITLE */}
      <h1 className="text-5xl font-bold mb-4 capitalize">
        {course || "No course"}
      </h1>

      <p className="text-gray-600 mb-12 text-lg">
        Choose how you want to learn
      </p>

      {/* FREQUENCY */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">
          Classes per week
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[2, 3, 5].map((f) => (
            <button
              key={f}
              onClick={() => setFrequency(f)}
              className={`h-28 rounded-2xl text-xl font-semibold border transition-all ${
                frequency === f
                  ? "bg-blue-600 text-white scale-105 shadow-lg"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              {f} / week
            </button>
          ))}
        </div>
      </section>

      {/* MODE */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">
          Mode
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["online", "offline", "1-1"].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`h-28 rounded-2xl text-xl font-semibold border transition-all ${
                mode === m
                  ? "bg-blue-600 text-white scale-105 shadow-lg"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </section>

      {/* PRICE + CTA */}
      <div className="flex items-center justify-between mt-10">
        <div
          className={`text-3xl font-bold text-blue-600 transition-all duration-200 ${
            animate ? "scale-110 opacity-80" : "scale-100 opacity-100"
          }`}
        >
          ₹{displayPrice}
          <span className="text-base font-medium text-gray-500 ml-2">
            / month
          </span>
        </div>

        <button
          onClick={handleContinue}
          disabled={!frequency || !mode}
          className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl text-lg font-semibold disabled:opacity-50"
        >
          Continue
        </button>
      </div>
    </main>
  );
}