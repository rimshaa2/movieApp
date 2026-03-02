"use client";

import { useEffect, useState } from "react";
import { auth, db } from "../lib/firebase/config";
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { Movie } from "../types";
import toast from "react-hot-toast";

export default function useMovies(isPublic = false) {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const authUnsubscribe = auth.onAuthStateChanged((user) => {
      let q;

      if (user && !isPublic) {
        q = query(
          collection(db, "userMovies"),
          where("userId", "==", user.uid),
          orderBy("createdAt", "desc"),
        );
      } else {
        q = query(
          collection(db, "userMovies"),
          orderBy("createdAt", "desc"),
          limit(50),
        );
      }
      const snapUnsubscribe = onSnapshot(q, (snapshot) => {
        const moviesData = snapshot.docs.map((doc) => {
          return {
            ...doc.data(),
            id: doc.ref.id,
          } as Movie;
        });
        setMovies(moviesData);
        setLoading(false);
      });
      return () => snapUnsubscribe();
    });
    return () => authUnsubscribe();
  }, [isPublic]);

  const deleteMovie = async (
    movieId: string,
    collectionName: string = "userMovies",
  ) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this?",
    );
    if (!confirmDelete) return false;

    try {
      await deleteDoc(doc(db, collectionName, movieId));
      toast.success("Movie deleted successfully");
    } catch (error) {
      toast.error("Error deleting movie");
      return false;
    }
  };

  return { movies, loading, deleteMovie };
}
