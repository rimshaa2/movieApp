"use client";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase/config";
import Link from "next/link";

export default function Navbar() {
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav className="w-full bg-[#0a0b0d] border-b border-white/5 py-4 px-8 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <Link
          href="/movies"
          className="text-2xl font-black text-white tracking-tighter"
        >
          Movies<span className="text-emerald-500">.</span>
        </Link>
      </div>
      <div className="flex items-center gap-10">
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/movies"
            className="text-xs font-bold text-white uppercase tracking-widest hover:text-emerald-400 transition-colors"
          >
            My Movies
          </Link>
          {user && (
            <>
              <Link
                href="/wishlist"
                className="text-xs font-bold text-gray-500 uppercase tracking-widest hover:text-white transition-colors"
              >
                Wishlist
              </Link>
              <Link
                href="/about"
                className="text-xs font-bold text-gray-500 uppercase tracking-widest hover:text-white transition-colors"
              >
                About
              </Link>
            </>
          )}
        </div>
      </div>
      <div className="flex items-center gap-6">
        {user ? (
          <div className="flex items-center gap-6 border border-white/10 px-4 py-2 rounded-lg">
            <span className="text-[10px] text-gray-500 font-mono uppercase tracking-tighter">
              {user.email}
            </span>
            <button
              onClick={handleLogout}
              className="text-xs font-bold text-red-500 hover:text-red-400 uppercase tracking-widest transition-colors"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link
            href="/"
            className="bg-emerald-500 hover:bg-emerald-400 text-black px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-emerald-500/10"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
