"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [grade, setGrade] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!email || !password) {
      alert("Email and password required");
      return;
    }

    setLoading(true);

    // 1️⃣ CREATE USER
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error || !data.user) {
      alert(error?.message || "Signup failed");
      setLoading(false);
      return;
    }

    // 🔥 CRITICAL FIX — GET SESSION
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      alert("Session not ready. Try logging in.");
      setLoading(false);
      return;
    }

    const userId = session.user.id;

    console.log("SESSION USER:", session.user);

    // 2️⃣ INSERT PROFILE (NOW RLS WILL PASS)
    const { data: inserted, error: profileError } = await supabase
      .from("profiles")
      .insert({
        id: userId,
        name,
        email,
        grade,
        role: "student",
      })
      .select();

    console.log("INSERT RESULT:", inserted);
    console.log("INSERT ERROR:", profileError);

    if (profileError) {
      alert("Profile insert failed");
      setLoading(false);
      return;
    }

    alert("Account created!");
    router.push("/login");
  };

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-20 text-gray-900">
      <h1 className="text-4xl font-bold mb-8">Register</h1>

      <div className="max-w-md bg-white border rounded-xl p-6 space-y-5">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border px-4 py-2 rounded"
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border px-4 py-2 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border px-4 py-2 rounded"
        />

        <select
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          className="w-full border px-4 py-2 rounded"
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

        <button
          onClick={handleSignup}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded"
        >
          {loading ? "Creating..." : "Create Account"}
        </button>
      </div>
    </main>
  );
}