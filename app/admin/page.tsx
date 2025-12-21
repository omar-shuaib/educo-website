"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AuthGuard from "@/components/authguard";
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
  const { user } = useAuth();
  const router = useRouter();

  const [myRole, setMyRole] = useState<string | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkRoleAndFetch = async () => {
      if (!user) return;

      // 1️⃣ Fetch logged-in user's role
      const { data: myProfile, error: roleError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (roleError || !myProfile) {
        router.replace("/dashboard");
        return;
      }

      // 🚫 Block students
      if (!["admin", "teacher"].includes(myProfile.role)) {
        router.replace("/dashboard");
        return;
      }

      setMyRole(myProfile.role);

      // 2️⃣ Fetch all profiles (admins only)
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error) {
        setProfiles(data || []);
      } else {
        console.error(error);
      }

      setLoading(false);
    };

    checkRoleAndFetch();
  }, [user, router]);

  return (
    <AuthGuard>
      <main className="min-h-screen bg-gray-50 px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Admin Dashboard
        </h1>

        {loading && (
          <p className="text-gray-700">Checking permissions…</p>
        )}

        {!loading && (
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
                  <tr
                    key={p.id}
                    className="border-b last:border-0 hover:bg-gray-50"
                  >
                    <td className="py-3 text-gray-800">{p.name || "—"}</td>
                    <td className="py-3 text-gray-800">{p.email}</td>
                    <td className="py-3 text-gray-800">{p.grade || "—"}</td>
                    <td className="py-3">
                      <span
                        className={`px-2 py-1 rounded text-sm font-medium ${
                          p.role === "admin"
                            ? "bg-purple-100 text-purple-800"
                            : p.role === "teacher"
                            ? "bg-green-100 text-green-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {p.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </AuthGuard>
  );
}
