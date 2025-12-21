"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/authguard";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabaseClient";

type Enrollment = {
  id: string;
  course: string | null;
  frequency: string | null;
  mode: string | null;
  price: number | null;
  created_at: string;
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrollments = async () => {
      if (!user) return;

      const { data, error } = await supabase
        .from("enrollments")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error) {
        setEnrollments(data || []);
      } else {
        console.error(error);
      }

      setLoading(false);
    };

    fetchEnrollments();
  }, [user]);

  return (
    <AuthGuard>
      <main className="min-h-screen bg-gray-50 px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Student Dashboard
        </h1>

        <div className="grid gap-6 max-w-4xl">

          {/* MY COURSES */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              My Courses
            </h2>

            {loading && (
              <p className="text-gray-500">Loading courses…</p>
            )}

            {!loading && enrollments.length === 0 && (
              <p className="text-gray-600">
                You haven’t enrolled in any courses yet.
              </p>
            )}

            {!loading && enrollments.length > 0 && (
              <div className="space-y-4">
                {enrollments.map((enrollment) => (
                  <div
                    key={enrollment.id}
                    className="border border-gray-100 rounded-lg p-4"
                  >
                    <p className="font-medium text-gray-900 capitalize">
                      {enrollment.course}
                    </p>
                    <p className="text-sm text-gray-600">
                      {enrollment.mode?.replace("-", " ")} •{" "}
                      {enrollment.frequency} classes / month
                    </p>
                    <p className="text-sm font-medium text-blue-600 mt-1">
                      ₹{enrollment.price}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* UPCOMING CLASSES */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Upcoming Classes
            </h2>
            <p className="text-gray-600">
              Your class schedule will appear here once classes are assigned.
            </p>
          </div>

          {/* PAYMENTS */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Payments
            </h2>
            <p className="text-gray-600">
              Payment history and invoices will be shown here.
            </p>
          </div>

        </div>
      </main>
    </AuthGuard>
  );
}
