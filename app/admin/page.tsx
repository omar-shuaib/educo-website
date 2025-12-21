"use client";

import { useEffect, useState } from "react";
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
  const [students, setStudents] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      if (!user) return;

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("role", "student");

      if (!error) {
        setStudents(data || []);
      } else {
        console.error(error);
      }

      setLoading(false);
    };

    fetchStudents();
  }, [user]);

  return (
    <AuthGuard>
      <main className="min-h-screen bg-gray-50 px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Teacher Dashboard
        </h1>

        {loading && <p className="text-gray-500">Loading students…</p>}

        {!loading && students.length === 0 && (
          <p className="text-gray-600">No students found.</p>
        )}

        {!loading && students.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-2">Name</th>
                  <th>Email</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id} className="border-b last:border-0">
                    <td className="py-2">{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.grade}</td>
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
