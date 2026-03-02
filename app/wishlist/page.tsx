"use client";
import ProtectedRoute from "../components/ProtectedRoute";
import MovieCard from "../components/MovieCard";
import Link from "next/link";
import useWishlist from "../hooks/useWishlist";

export default function WishlistPage() {
  const { wishlistItems, loading } = useWishlist();

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-900 p-8">
        <main className="max-w-7xl mx-auto">
          <div className="mb-12 border-b border-white/5 pb-6">
            <h1 className="text-white text-4xl font-black tracking-tighter uppercase">
              Wishlist<span className="text-emerald-600">.</span>
            </h1>
            <p className="text-gray-500 text-xs font-medium mt-1 tracking-widest uppercase">
              Movies you want to watch later
            </p>
          </div>
          {loading ? (
            <></>
          ) : wishlistItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-white/5 rounded-3xl">
              <p className="text-gray-500 mb-6">Your wishlist is empty.</p>
              <Link
                href="/movies"
                className="text-black bg-emerald-600 px-6 py-2 rounded-full text-xs font-bold hover:bg-emerald-400 transition-colors"
              >
                Explore Movies
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
              {wishlistItems.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isWishlistPage={true}
                  onEdit={() => {}}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
