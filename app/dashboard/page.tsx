"use client";

import AuthGuard from "@/components/authguard";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <AuthGuard>
      <main className="min-h-screen bg-gray-50 px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Student Dashboard
        </h1>

        <p className="text-gray-600 mb-10">
          Welcome back{user?.email ? `, ${user.email}` : ""} 👋
        </p>

        <div className="grid gap-6 max-w-2xl">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              My Courses
            </h2>
            <p className="text-gray-600">
              You haven’t enrolled in any courses yet.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Upcoming Classes
            </h2>
            <p className="text-gray-600">
              Your class schedule will appear here.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Payments
            </h2>
            <p className="text-gray-600">
              No payments yet.
            </p>
          </div>
        </div>
      </main>
    </AuthGuard>
  );
}
