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

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace("/login");
      return;
    }

    const init = async () => {
      // ✅ READ ROLE FROM JWT (NO DB QUERY)
      const role =
        user.app_metadata?.role ||
        user.user_metadata?.role ||
        null;

      // 🚫 HARD BLOCK
      if (!["admin", "teacher"].includes(role)) {
        router.replace("/dashboard");
        return;
      }

      // ✅ Admin confirmed → fetch all profiles
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
      } else {
        setProfiles(data || []);
      }

      setChecking(false);
    };

    init();
  }, [user, authLoading, router]);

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

      <div className="bg-white border border-gray-200 rounded-xl p-6 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-300 text-left">
              <th className="py-3 text-gray-900 font-semibold">Name</th>
              <th className="py-3 text-gray-900 font-semibold">Email</th>
              <th className="py-3 text-gray-900 font-semibold">Grade</th>
              <th className="py-3 text-gray-900 font-semibold">Role</th>
            </tr>
          </thead>
          <tbody>
            {profiles.map((p) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="py-3 text-gray-800">{p.name || "—"}</td>
                <td className="py-3 text-gray-800">{p.email}</td>
                <td className="py-3 text-gray-800">{p.grade || "—"}</td>
                <td className="py-3 text-gray-800">{p.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
