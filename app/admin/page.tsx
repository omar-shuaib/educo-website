"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Profile = {
  id: string;
  name: string;
  email: string;
};

type Enrollment = {
  id: string;
  user_id: string;
  course: string;
  frequency: number;
  mode: string;
  price: number;
};

export default function AdminPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [enrollments, setEnrollments] = useState<Record<string, Enrollment[]>>(
    {}
  );
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    // 🔥 GET CURRENT USER
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    // 🔥 FETCH ALL EXCEPT CURRENT USER
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .neq("id", user.id); // 👈 THIS LINE FIXES IT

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

  return (
    <main className="p-10 bg-gray-50 min-h-screen text-gray-900">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {profiles.map((p) => (
        <div key={p.id} className="border bg-white mb-3 rounded shadow-sm">

          <div
            onClick={() => toggleUser(p.id)}
            className="p-4 flex justify-between cursor-pointer hover:bg-gray-50"
          >
            <div>
              <p className="font-semibold">{p.name}</p>
              <p className="text-sm text-gray-600">{p.email}</p>
            </div>

            <span className="text-blue-600">
              {expanded === p.id ? "Hide" : "View"}
            </span>
          </div>

          {expanded === p.id && (
            <div className="p-4 bg-gray-50">
              {enrollments[p.id]?.length === 0 && (
                <p>No enrollments</p>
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
          )}
        </div>
      ))}
    </main>
  );
}