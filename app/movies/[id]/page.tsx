"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/app/lib/firebase/config";
import BackButton from "@/app/components/BackButton";

export default function PersonalMovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      if (!id) return;
      const docRef = doc(db, "userMovies", id as string);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setMovie(docSnap.data());
      }

      setLoading(false);
    };
    fetchMovie();
  }, [id]);

  if (loading) return <div>Loading....</div>;
  if (!movie) return <div>Movie not found in your library</div>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <BackButton />

      <div className="max-w-5xl mx-auto mt-10 flex flex-col md:flex-row gap-12 bg-[#1a2129] rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
        <div className="w-full md:w-1/3">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4 w-full md:w-2/3 flex flex-col gap-6">
          <div className="flex justify-between items-start">
            <h1 className="text-5xl font-black tracking-tighter uppercase">
              {movie.title}
            </h1>
            <div className="bg-orange-500 px-4 py-2 rounded-2xl font-bold">
              {movie.rating || "N/A"}
            </div>
          </div>

          <p className="text-emerald-400 font-medium uppercase">
            {movie.year} - {movie.genre}
          </p>

          <div className="space-y-2">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">
              The Storyline
            </h3>
            <p className="text-gray-300 leading-relaxed italic">
              {movie.plot || "No plot provided"}
            </p>
          </div>

          <div className="pt-6 border-t border-white/5">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-2">
              Starring
            </h3>
            <p className="text-gray-400">{movie.cast || "No cast provided"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
