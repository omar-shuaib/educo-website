"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabaseClient";

export default function Navbar() {
  const { user } = useAuth();
  const role = user?.app_metadata?.role;
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  const NavLinks = () => (
    <>
      <Link
        href="/"
        className="text-gray-700 hover:text-blue-800 text-sm font-medium"
      >
        Home
      </Link>

      <Link
        href="/courses"
        className="text-gray-700 hover:text-blue-800 text-sm font-medium"
      >
        Courses
      </Link>

      <Link
        href="/contact"
        className="text-gray-700 hover:text-blue-800 text-sm font-medium"
      >
        Contact
      </Link>

      {/* LOGGED OUT */}
      {!user && (
        <>
          <Link
            href="/login"
            className="text-gray-700 hover:text-blue-800 text-sm font-medium"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            Register
          </Link>
        </>
      )}

      {/* STUDENT */}
      {user && role !== "admin" && role !== "teacher" && (
        <>
          <Link
            href="/dashboard"
            className="text-gray-700 hover:text-blue-800 text-sm font-medium"
          >
            Dashboard
          </Link>

          <button
            onClick={handleSignOut}
            className="text-red-600 hover:text-red-700 text-sm font-medium"
          >
            Sign out
          </button>
        </>
      )}

      {/* ADMIN / TEACHER */}
      {user && (role === "admin" || role === "teacher") && (
        <>
          <Link
            href="/admin"
            className="text-gray-700 hover:text-blue-800 text-sm font-medium"
          >
            Admin Dashboard
          </Link>

          <button
            onClick={handleSignOut}
            className="text-red-600 hover:text-red-700 text-sm font-medium"
          >
            Sign out
          </button>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* LOGO */}
          <Link
            href="/"
            className="text-2xl font-bold text-blue-800"
          >
            EduCo
          </Link>

          {/* DESKTOP */}
          <div className="hidden md:flex items-center space-x-6">
            <NavLinks />
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-700"
          >
            <svg
              className={`${isOpen ? "hidden" : "block"} h-6 w-6`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>

            <svg
              className={`${isOpen ? "block" : "hidden"} h-6 w-6`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-3">
          <NavLinks />
        </div>
      )}
    </nav>
  );
}
