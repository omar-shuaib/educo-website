"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type Profile = {
  id: string;
  name: string;
  email: string;
  grade: string;
  role: string;
};

type Enrollment = {
  id: string;
  course: string;
  frequency: number;
  mode: string;
  price: number;
};

export default function Dashboard() {
  const router = useRouter();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      // ✅ GET SESSION
      const {
        data: { session },
      } = await supabase.auth.getSession();

      console.log("SESSION:", session);

      if (!session) {
        router.replace("/login");
        return;
      }

      const user = session.user;

      // ✅ FETCH PROFILE
      const { data: profileData, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      console.log("PROFILE:", profileData, error);

      if (!profileData) {
        alert("Profile not found");
        router.replace("/login");
        return;
      }

      // 🔥 ADMIN REDIRECT (THIS IS YOUR REAL ISSUE)
      if (profileData.role === "admin") {
        console.log("➡️ Redirecting to admin...");
        router.replace("/admin");
        return;
      }

      setProfile(profileData);

      // ✅ FETCH ENROLLMENTS
      const { data: enrollmentData } = await supabase
        .from("enrollments")
        .select("*")
        .eq("user_id", user.id);

      setEnrollments(enrollmentData || []);
      setLoading(false);
    };

    loadData();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-8 py-16 text-gray-900">
      <h1 className="text-4xl font-bold mb-10">Student Dashboard</h1>

      {/* PROFILE */}
      <div className="bg-white border rounded-xl p-6 mb-10">
        <h2 className="text-xl font-semibold mb-4">Profile</h2>

        <p><b>Name:</b> {profile?.name}</p>
        <p><b>Email:</b> {profile?.email}</p>
        <p><b>Grade:</b> {profile?.grade}</p>
      </div>

      {/* COURSES */}
      <div>
        <h2 className="text-xl font-semibold mb-4">My Courses</h2>

        {enrollments.length === 0 && (
          <p>No enrollments yet.</p>
        )}

        {enrollments.map((e) => (
          <div key={e.id} className="bg-white border p-4 mb-3 rounded">
            <p className="font-semibold">{e.course}</p>
            <p>{e.mode} • {e.frequency}/week</p>
            <p className="text-blue-600">₹{e.price}</p>
          </div>
        ))}
      </div>
    </main>
  );
}