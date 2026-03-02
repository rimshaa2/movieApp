"use client";
import { useState } from "react";
import MovieCard from "./MovieCard";
import { Movie } from "../types";
import AddMovieForm from "./AddMovieForm";
import useMovies from "../hooks/useMovies";
import { useFilter } from "../hooks/useFilter";
import FilterBar from "./FilterBar";

export default function MyCollection() {
  const { movies } = useMovies();
  const filterProps = useFilter(movies);
  const [editingMovie, setEditingMovies] = useState<Movie | null>(null);

  return (
    <div className="mt-4">
      <FilterBar movies={movies} filterProps={filterProps} />
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-xl font-bold text-white uppercase tracking-widest">
          Recent Additions
        </h2>
        <div className="h-px flex-1 bg-white/5"></div>
      </div>

      {movies.length === 0 ? (
        <p className="text-gray-500 italic">
          Your collection is empty. Add a movie above!
        </p>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filterProps.filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onEdit={(m) => setEditingMovies(m)}
              />
            ))}
          </div>

          {editingMovie && (
            <AddMovieForm
              onClose={() => setEditingMovies(null)}
              editData={editingMovie}
            />
          )}
        </>
      )}
    </div>
  );
}
