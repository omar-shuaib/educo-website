"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, loading } = useAuth();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="text-2xl font-bold text-blue-800 hover:text-blue-900 transition-colors"
            >
              EduCo
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-800 text-sm font-medium">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-800 text-sm font-medium">
              About
            </Link>
            <Link href="/courses" className="text-gray-700 hover:text-blue-800 text-sm font-medium">
              Courses
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-800 text-sm font-medium">
              Contact
            </Link>

            {!loading && !user && (
              <>
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-blue-800 text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                >
                  Register
                </Link>
              </>
            )}

            {!loading && user && (
              <button
                onClick={handleLogout}
                className="text-red-600 hover:text-red-700 text-sm font-medium"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-800 hover:bg-gray-100"
            >
              <span className="sr-only">Open main menu</span>

              <svg
                className={`${isOpen ? "hidden" : "block"} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>

              <svg
                className={`${isOpen ? "block" : "hidden"} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`${isOpen ? "block" : "hidden"} md:hidden bg-white border-t border-gray-200`}>
        <div className="px-2 pt-2 pb-3 space-y-1">
          <Link href="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700">
            Home
          </Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700">
            About
          </Link>
          <Link href="/courses" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700">
            Courses
          </Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700">
            Contact
          </Link>

          {!loading && !user && (
            <>
              <Link href="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700">
                Login
              </Link>
              <Link href="/register" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-blue-700">
                Register
              </Link>
            </>
          )}

          {!loading && user && (
            <button
              onClick={handleLogout}
              className="block w-full text-left px-3 py-2 text-red-600"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
