"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AuthGuard from "@/components/authguard";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabaseClient";

type Profile = {
  id: string;
  name: string | null;
  email: string | null;
  grade: string | null;
};

type Enrollment = {
  id: string;
  course: string | null;
  frequency: string | null;
  mode: string | null;
  price: number | null;
  created_at: string;
};

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) return;

    // 🔁 Redirect admins to admin dashboard
    const role = user.app_metadata?.role;
    if (["admin", "teacher"].includes(role)) {
      router.replace("/admin");
      return;
    }

    const loadData = async () => {
      const [{ data: profileData }, { data: enrollmentData }] =
        await Promise.all([
          supabase.from("profiles").select("*").eq("id", user.id).single(),
          supabase
            .from("enrollments")
            .select("*")
            .order("created_at", { ascending: false }),
        ]);

      setProfile(profileData);
      setEnrollments(enrollmentData || []);
      setLoading(false);
    };

    loadData();
  }, [user, authLoading, router]);

  if (loading) {
    return (
      <AuthGuard>
        <p className="p-10 text-gray-700">Loading dashboard…</p>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <main className="min-h-screen bg-gray-50 px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Student Dashboard
        </h1>

        <div className="grid gap-6 max-w-4xl">
          {/* PROFILE */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              My Profile
            </h2>

            {profile && (
              <div className="space-y-2 text-gray-700">
                <p>
                  <span className="font-medium">Name:</span>{" "}
                  {profile.name || "—"}
                </p>
                <p>
                  <span className="font-medium">Email:</span>{" "}
                  {profile.email}
                </p>
                <p>
                  <span className="font-medium">Grade:</span>{" "}
                  {profile.grade || "—"}
                </p>
              </div>
            )}
          </div>

          {/* MY COURSES */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              My Courses
            </h2>

            {enrollments.length === 0 && (
              <p className="text-gray-600">
                You haven’t enrolled in any courses yet.
              </p>
            )}

            {enrollments.length > 0 && (
              <div className="space-y-4">
                {enrollments.map((e) => (
                  <div
                    key={e.id}
                    className="border border-gray-100 rounded-lg p-4"
                  >
                    <p className="font-medium text-gray-900 capitalize">
                      {e.course}
                    </p>
                    <p className="text-sm text-gray-600">
                      {e.mode?.replace("-", " ")} •{" "}
                      {e.frequency} / month
                    </p>
                    <p className="text-sm font-medium text-blue-600 mt-1">
                      ₹{e.price}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </AuthGuard>
  );
}
