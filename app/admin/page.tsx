"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";

type Profile = {
  id: string;
  name: string | null;
  email: string | null;
  grade: string | null;
  role: string;
};

type Enrollment = {
  id: string;
  course: string | null;
  frequency: string | null;
  mode: string | null;
  price: number | null;
};

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [expandedUser, setExpandedUser] = useState<string | null>(null);
  const [enrollments, setEnrollments] = useState<Record<string, Enrollment[]>>(
    {}
  );
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace("/login");
      return;
    }

    const role = user.app_metadata?.role;
    if (!["admin", "teacher"].includes(role)) {
      router.replace("/dashboard");
      return;
    }

    const fetchProfiles = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error) setProfiles(data || []);
      setChecking(false);
    };

    fetchProfiles();
  }, [user, authLoading, router]);

  const toggleUser = async (userId: string) => {
    if (expandedUser === userId) {
      setExpandedUser(null);
      return;
    }

    setExpandedUser(userId);

    // Fetch enrollments only once per user
    if (!enrollments[userId]) {
      const { data } = await supabase
        .from("enrollments")
        .select("*")
        .eq("user_id", userId);

      setEnrollments((prev) => ({
        ...prev,
        [userId]: data || [],
      }));
    }
  };

  if (checking) {
    return (
      <div className="p-10 text-gray-700">
        Checking admin permissions…
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-20">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Admin Dashboard
      </h1>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {profiles.map((p) => (
          <div key={p.id} className="border-b last:border-0">
            {/* STUDENT ROW */}
            <div
              className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
              onClick={() => toggleUser(p.id)}
            >
              <div>
                <p className="font-medium text-gray-900">
                  {p.name || "—"}
                </p>
                <p className="text-sm text-gray-600">{p.email}</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-700">
                  {p.grade || "—"}
                </span>
                <span className="text-sm text-blue-600">
                  {expandedUser === p.id ? "Hide" : "View"}
                </span>
              </div>
            </div>

            {/* ENROLLMENTS */}
            {expandedUser === p.id && (
              <div className="bg-gray-50 px-6 py-4">
                {enrollments[p.id]?.length === 0 && (
                  <p className="text-gray-600 text-sm">
                    No enrollments found.
                  </p>
                )}

                {enrollments[p.id]?.length > 0 && (
                  <div className="space-y-3">
                    {enrollments[p.id].map((e) => (
                      <div
                        key={e.id}
                        className="bg-white border border-gray-200 rounded-lg p-4"
                      >
                        <p className="font-medium text-gray-900 capitalize">
                          {e.course}
                        </p>
                        <p className="text-sm text-gray-600">
                          {e.mode?.replace("-", " ")} •{" "}
                          {e.frequency} / month
                        </p>
                        <p className="text-sm font-medium text-blue-600">
                          ₹{e.price}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
