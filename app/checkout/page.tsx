"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function CheckoutPage() {
  const router = useRouter();
  const params = useSearchParams();

  const course = params.get("course") || "";
  const frequency = Number(params.get("frequency") || 0);
  const mode = params.get("mode") || "";

  const price =
    frequency && mode
      ? mode === "1-1"
        ? frequency * 1000
        : frequency * 500
      : 0;

  const [loading, setLoading] = useState(false);

  const handleEnroll = async () => {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Login required");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("enrollments").insert({
      user_id: user.id,
      course,
      frequency,
      mode,
      price,
    });

    if (error) {
      console.error(error);
      alert("Enrollment failed");
      setLoading(false);
      return;
    }

    alert("Enrollment successful!");
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-20 text-gray-900">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">
        Checkout
      </h1>

      <div className="max-w-md bg-white border border-gray-200 rounded-xl p-6 space-y-5 shadow-sm">

        <div>
          <p className="text-sm text-gray-500">Course</p>
          <p className="font-semibold text-gray-900 capitalize">
            {course}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Frequency</p>
          <p className="text-gray-900">
            {frequency} / week
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Mode</p>
          <p className="text-gray-900 capitalize">
            {mode}
          </p>
        </div>

        <div className="pt-4 border-t">
          <p className="text-sm text-gray-500">Total Price</p>
          <p className="text-2xl font-bold text-blue-600">
            ₹{price}
            <span className="text-sm text-gray-500 ml-2">
              / month
            </span>
          </p>
        </div>

        <button
          onClick={handleEnroll}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
        >
          {loading ? "Processing..." : "Confirm Enrollment"}
        </button>

      </div>
    </main>
  );
}