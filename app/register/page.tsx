"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import AuthGuard from "@/components/authguard";

export default function RegisterPage() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [grade, setGrade] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!email || !password) {
      alert("Email and password are required");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Account created successfully!");
    }

    setLoading(false);
  };

  return (
    <AuthGuard>
      <main className="min-h-screen bg-gray-50 px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Student Registration
        </h1>

        <form
          className="max-w-md bg-white border border-gray-200 rounded-xl p-6 space-y-5"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            placeholder="Student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          />

          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            {loading ? "Creating account…" : "Proceed"}
          </button>

          <p className="text-xs text-gray-400 text-center">
            {searchParams.toString()}
          </p>
        </form>
      </main>
    </AuthGuard>
  );
}
