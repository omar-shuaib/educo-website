"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import AuthGuard from "@/components/authguard";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();

  const [saving, setSaving] = useState(false);

  const course = searchParams.get("course");
  const frequency = searchParams.get("freq");
  const mode = searchParams.get("mode");
  const price = searchParams.get("price");

  const handleEnroll = async () => {
    if (!user) return;

    setSaving(true);

    console.log("ENROLLMENT INSERT START");

    const { data, error } = await supabase
      .from("enrollments")
      .insert({
        user_id: user.id,
        course,
        frequency,
        mode,
        price: price ? Number(price) : null,
      })
      .select();

    console.log("ENROLLMENT INSERT DATA:", data);
    console.log("ENROLLMENT INSERT ERROR:", error);

    if (error) {
      alert("Failed to save enrollment. Check console.");
    } else {
      alert("Enrollment saved successfully!");
      router.push("/dashboard");
    }

    setSaving(false);
  };

  return (
    <AuthGuard>
      <main className="min-h-screen bg-gray-50 px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Checkout
        </h1>

        <div className="max-w-md bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Order Summary
          </h2>

          <div className="space-y-3 text-gray-700">
            <div className="flex justify-between">
              <span>Course</span>
              <span className="font-medium capitalize">
                {course}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Classes / month</span>
              <span className="font-medium">
                {frequency}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Mode</span>
              <span className="font-medium capitalize">
                {mode?.replace("-", " ")}
              </span>
            </div>

            <div className="border-t pt-4 mt-4 flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span className="text-blue-600">
                ₹{price}
              </span>
            </div>
          </div>

          <button
            onClick={handleEnroll}
            disabled={saving}
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            {saving ? "Saving…" : "Confirm Enrollment"}
          </button>
        </div>
      </main>
    </AuthGuard>
  );
}
