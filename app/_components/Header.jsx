"use client";
import { useState } from "react";
import { Menu, X, User } from "lucide-react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-indigo-600">ScribblesDEMO</h1>

        {/* Desktop Nav */}
        <nav className="space-x-6 hidden md:flex items-center">
          <a href="/" className="hover:text-indigo-500">Home</a>
          {/* <a href="/" className="hover:text-indigo-500">Products</a> */}
          <a href="/author" className="hover:text-indigo-500">Author</a>
          <a href="/contact" className="hover:text-indigo-500">Contact</a>

          {session ? (
            <div className="flex items-center space-x-3">
              <User className="text-indigo-600" size={24} />
              <div>
                <p className="text-sm font-medium">{session.user?.name}</p>
                <p className="text-xs text-gray-500">{session.user?.email}</p>
              </div>
              <Link
                href="/bookings"
                className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded hover:bg-indigo-200 text-sm"
              >
                My Bookings
              </Link>
              <Link
                href="/orders"
                className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded hover:bg-indigo-200 text-sm"
              >
                My Orders
              </Link>
              <button
                onClick={() => signOut()}
                className="ml-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="ml-6 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
            >
              Login
            </Link>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md border-t border-gray-200">
          <nav className="flex flex-col p-4 space-y-3">
            <a href="/" className="hover:text-indigo-500" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="/author" className="hover:text-indigo-500" onClick={() => setMenuOpen(false)}>Author</a>
            <a href="/contact" className="hover:text-indigo-500" onClick={() => setMenuOpen(false)}>Contact</a>

            {session ? (
              <>
                <div className="flex items-center space-x-2">
                  <User className="text-indigo-600" size={20} />
                  <div>
                    <p className="text-sm font-medium">{session.user?.name}</p>
                    <p className="text-xs text-gray-500">{session.user?.email}</p>
                  </div>
                </div>
                <Link
                  href="/bookings"
                  className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded hover:bg-indigo-200 text-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  My Bookings
                </Link>
                <Link
                  href="/orders"
                  className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded hover:bg-indigo-200 text-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  My Orders
                </Link>
                <button
                  onClick={() => { setMenuOpen(false); signOut(); }}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
