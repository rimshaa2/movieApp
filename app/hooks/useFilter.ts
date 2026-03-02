"use client";

import { useMemo, useState } from "react";
import { Movie } from "../types";

export function useFilter(movies: Movie[]) {
  const [genre, setGenre] = useState("All");
  const [year, setYear] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const now = new Date();

  const filteredMovies = useMemo(() => {
    let result = [...movies];

    if (genre != "All") {
      result = result.filter((m) =>
        m.genre?.toLowerCase().includes(genre.toLowerCase()),
      );
    }

    if (year != "All") {
      result = result.filter((m) => m.year === year);
    }

    result.sort((a, b) => {
      const getTime = (date: any) => {
        if (!date) return 0;
        if (date.seconds) return date.seconds * 1000;
        return new Date(date).getTime();
      };
      const dateA = getTime(a.createdAt);
      const dateB = getTime(b.createdAt);
      return sortBy === "newest" ? dateB - dateA : dateA - dateB;
    });
    return result;
  }, [movies, genre, year, sortBy]);
  return {
    filters: { genre, year, sortBy },
    setGenre,
    setYear,
    setSortBy,
    filteredMovies,
  };
}
