"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Profile = {
  id: string;
  name: string;
  email: string;
  role: string;
};

type Enrollment = {
  id: string;
  course: string;
  frequency: number;
  mode: string;
  price: number;
};

export default function AdminPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [enrollments, setEnrollments] = useState<Record<string, Enrollment[]>>(
    {}
  );
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    setCurrentUserId(user.id);

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });

    setProfiles(data || []);
  };

  const toggleUser = async (id: string) => {
    if (expanded === id) {
      setExpanded(null);
      return;
    }

    setExpanded(id);

    if (!enrollments[id]) {
      const { data } = await supabase
        .from("enrollments")
        .select("*")
        .eq("user_id", id);

      setEnrollments((prev) => ({
        ...prev,
        [id]: data || [],
      }));
    }
  };

  const deleteUser = async (id: string) => {
    if (id === currentUserId) return;

    if (!confirm("Delete this user?")) return;

    await supabase.from("enrollments").delete().eq("user_id", id);
    await supabase.from("profiles").delete().eq("id", id);

    loadProfiles();
  };

  const changeRole = async (id: string, role: string) => {
    await supabase.from("profiles").update({ role }).eq("id", id);
    loadProfiles();
  };

  const roleColor = (role: string) => {
    if (role === "admin") return "text-red-600";
    if (role === "teacher") return "text-green-600";
    return "text-gray-600";
  };

  return (
    <main className="p-10 bg-gray-50 min-h-screen text-gray-900">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {profiles.map((p) => (
        <div key={p.id} className="border bg-white mb-4 rounded shadow-sm">

          {/* USER ROW */}
          <div
            onClick={() => toggleUser(p.id)}
            className="p-4 flex justify-between items-center cursor-pointer hover:bg-gray-50"
          >
            <div>
              <p className="font-semibold">
                {p.name}
                {p.id === currentUserId && (
                  <span className="ml-2 text-xs text-gray-500">(You)</span>
                )}
              </p>
              <p className="text-sm text-gray-600">{p.email}</p>
            </div>

            <div className="flex items-center gap-4">
              <span className={`text-sm font-medium ${roleColor(p.role)}`}>
                {p.role}
              </span>

              <span className="text-blue-600">
                {expanded === p.id ? "Hide" : "View"}
              </span>
            </div>
          </div>

          {/* EXPANDED */}
          {expanded === p.id && (
            <div className="p-4 bg-gray-50 space-y-4">

              {/* ENROLLMENTS */}
              <div>
                <p className="font-medium mb-2">Enrollments</p>

                {enrollments[p.id]?.length === 0 && (
                  <p className="text-gray-500">None</p>
                )}

                {enrollments[p.id]?.map((e) => (
                  <div key={e.id} className="border p-3 mb-2 rounded bg-white">
                    <p className="font-medium">{e.course}</p>
                    <p className="text-sm text-gray-600">
                      {e.mode} • {e.frequency}/week
                    </p>
                    <p className="text-blue-600">₹{e.price}</p>
                  </div>
                ))}
              </div>

              {/* ACTIONS */}
              <div className="flex flex-wrap gap-3">

                {p.role !== "admin" && (
                  <button
                    disabled={p.id === currentUserId}
                    onClick={() => changeRole(p.id, "admin")}
                    className={`px-4 py-2 rounded text-white ${
                      p.id === currentUserId
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    Make Admin
                  </button>
                )}

                {p.role !== "teacher" && (
                  <button
                    disabled={p.id === currentUserId}
                    onClick={() => changeRole(p.id, "teacher")}
                    className={`px-4 py-2 rounded text-white ${
                      p.id === currentUserId
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-purple-600 hover:bg-purple-700"
                    }`}
                  >
                    Make Teacher
                  </button>
                )}

                {p.role !== "student" && (
                  <button
                    disabled={p.id === currentUserId}
                    onClick={() => changeRole(p.id, "student")}
                    className={`px-4 py-2 rounded text-white ${
                      p.id === currentUserId
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gray-600 hover:bg-gray-700"
                    }`}
                  >
                    Make Student
                  </button>
                )}

                <button
                  disabled={p.id === currentUserId}
                  onClick={() => deleteUser(p.id)}
                  className={`px-4 py-2 rounded text-white ${
                    p.id === currentUserId
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  Delete
                </button>

              </div>

            </div>
          )}
        </div>
      ))}
    </main>
  );
}