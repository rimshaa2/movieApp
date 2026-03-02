"use client";
import AddMovieForm from "../components/AddMovieForm";
import MyCollection from "../components/MyCollection";
import { Movie } from "../types";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function MoviesPage() {
  const [isForm, setIsForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-900">
      <main className="p-8 max-w-7xl mx-auto relative">
        <div className="flex justify-between items-center mb-10 border-b border-white/5 pb-6">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase">
              Library<span className="text-emerald-500">.</span>
            </h1>
            <p className="text-gray-400 text-xs font-medium mt-1 tracking-widest uppercase">
              Manage your personal collection
            </p>
          </div>

          {user && (
            <button
              onClick={() => setIsForm(true)}
              className=" group flex items-center justify-center bg-emerald-500 font-bold hover:bg-emerald-600 text-white px-6 py-2 rounded-full transition-all active:scale-95 shadow-lg shadow-emerald-500/20"
            >
              <span className="text-xl font-bold transition-transform group-hover:rotate-90">
                +
              </span>
              <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 group-hover:max-w-xs group-hover:opacity-100 group-hover:ml-2 transition-all duration-300 font-bold uppercase tracking-widest text-md">
                Add Movie
              </span>
            </button>
          )}
        </div>

        {isForm && user && (
          <AddMovieForm
            onClose={() => setIsForm(false)}
            editData={editingMovie}
          />
        )}

        <section className="pt-4">
          <MyCollection />
        </section>
      </main>
    </div>
  );
}
