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

      if (error) {
        console.error("Enrollment fetch error:", error.message);
      } else {
        setEnrollments(data || []);
      }

      setLoading(false);
    };

    fetchEnrollments();
  }, [user]);

  return (
    <AuthGuard>
      <main className="min-h-screen bg-gray-50 px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Student Dashboard
        </h1>

        {loading && (
          <p className="text-gray-500">Loading enrollments…</p>
        )}

        {!loading && enrollments.length === 0 && (
          <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-xl">
            <p className="text-gray-600">
              You haven’t enrolled in any courses yet.
            </p>
          </div>
        )}

        {!loading && enrollments.length > 0 && (
          <div className="grid gap-6 max-w-2xl">
            {enrollments.map((enrollment) => (
              <div
                key={enrollment.id}
                className="bg-white border border-gray-200 rounded-xl p-6"
              >
                <h2 className="text-lg font-semibold text-gray-900 mb-2 capitalize">
                  {enrollment.course}
                </h2>

                <div className="text-gray-700 space-y-1">
                  <p>
                    <span className="font-medium">Mode:</span>{" "}
                    {enrollment.mode?.replace("-", " ")}
                  </p>
                  <p>
                    <span className="font-medium">Classes / month:</span>{" "}
                    {enrollment.frequency}
                  </p>
                  <p>
                    <span className="font-medium">Price:</span>{" "}
                    ₹{enrollment.price}
                  </p>
                </div>

                <p className="text-xs text-gray-400 mt-4">
                  Enrolled on{" "}
                  {new Date(enrollment.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </AuthGuard>
  );
}
