"use client";

import { useSearchParams } from "next/navigation";
import AuthGuard from "@/components/authguard";

export default function CheckoutPage() {
  const searchParams = useSearchParams();

  const course = searchParams.get("course");
  const freq = searchParams.get("freq");
  const mode = searchParams.get("mode");
  const price = searchParams.get("price");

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
              <span>Classes per month</span>
              <span className="font-medium">
                {freq}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Learning mode</span>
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
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
            disabled
          >
            Pay Now (Coming Soon)
          </button>
        </div>
      </main>
    </AuthGuard>
  );
}
