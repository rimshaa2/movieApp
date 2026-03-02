"use client";

import { useState } from "react";
import { auth, db } from "../lib/firebase/config";
import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { Movie } from "../types";
import toast from "react-hot-toast";

export default function useMovieForm(
  editData: Movie | null,
  _onClose: () => void,
) {
  const [loading, setLoading] = useState(false);
  const [movieData, setMovieData] = useState<Movie>(
    editData || {
      userId: "",
      createdAt: new Date(),
      title: "",
      year: "",
      genre: "",
      posterUrl: "",
      plot: "",
      cast: "",
      rating: "",
      id: "",
    },
  );
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    if (!name) return;
    setMovieData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitForm = async (e: any) => {
    e.preventDefault();
    if (!auth.currentUser) return toast.error("You must be logged in");
    setLoading(true);

    try {
      if (editData?.id) {
        const movieRef = doc(db, "userMovies", editData.id);
        await updateDoc(movieRef, {
          ...movieData,
          updatedAt: serverTimestamp(),
        });
        toast.success("Movie updated successfully");
      } else {
        await addDoc(collection(db, "userMovies"), {
          ...movieData,
          userId: auth.currentUser.uid,
          createdAt: serverTimestamp(),
        });
        toast.success("Movie added successfully");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to save movie");
    } finally {
      setLoading(false);
    }
  };
  return { movieData, loading, handleChange, submitForm };
}
