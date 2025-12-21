"use client";

import { useEffect, useState } from "react";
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
  const { user } = useAuth();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");

  useEffect(() => {
    const loadData = async () => {
      if (!user) return;

      const [{ data: profileData }, { data: enrollmentData }] =
        await Promise.all([
          supabase.from("profiles").select("*").eq("id", user.id).single(),
          supabase
            .from("enrollments")
            .select("*")
            .order("created_at", { ascending: false }),
        ]);

      if (profileData) {
        setProfile(profileData);
        setName(profileData.name || "");
        setGrade(profileData.grade || "");
      }

      setEnrollments(enrollmentData || []);
      setLoading(false);
    };

    loadData();
  }, [user]);

  const handleSaveProfile = async () => {
    if (!user) return;

    setSaving(true);

    const { error } = await supabase
      .from("profiles")
      .update({ name, grade })
      .eq("id", user.id);

    if (error) {
      alert("Failed to update profile");
    } else {
      setProfile((prev) =>
        prev ? { ...prev, name, grade } : prev
      );
      setEditing(false);
    }

    setSaving(false);
  };

  return (
    <AuthGuard>
      <main className="min-h-screen bg-gray-50 px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Student Dashboard
        </h1>

        {loading && (
          <p className="text-gray-500">Loading dashboard…</p>
        )}

        {!loading && (
          <div className="grid gap-6 max-w-4xl">

            {/* PROFILE */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  My Profile
                </h2>
                {!editing && (
                  <button
                    onClick={() => setEditing(true)}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                )}
              </div>

              {!editing && profile && (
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

              {editing && (
                <div className="space-y-4">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900"
                  />

                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900"
                  >
                    <option value="">Select grade</option>
                    <option>Grade 6</option>
                    <option>Grade 7</option>
                    <option>Grade 8</option>
                    <option>Grade 9</option>
                    <option>Grade 10</option>
                    <option>Grade 11</option>
                    <option>Grade 12</option>
                  </select>

                  <div className="flex gap-3">
                    <button
                      onClick={handleSaveProfile}
                      disabled={saving}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium disabled:opacity-50"
                    >
                      {saving ? "Saving…" : "Save"}
                    </button>

                    <button
                      onClick={() => {
                        setEditing(false);
                        setName(profile?.name || "");
                        setGrade(profile?.grade || "");
                      }}
                      className="text-gray-600 hover:underline"
                    >
                      Cancel
                    </button>
                  </div>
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

            {/* PLACEHOLDERS */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Upcoming Classes
              </h2>
              <p className="text-gray-600">
                Class schedule will appear here.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Payments
              </h2>
              <p className="text-gray-600">
                Payment history will appear here.
              </p>
            </div>

          </div>
        )}
      </main>
    </AuthGuard>
  );
}
