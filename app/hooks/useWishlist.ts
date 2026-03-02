"use client";
import { useState, useEffect } from "react";
import { Movie } from "../types";
import { auth, db } from "../lib/firebase/config";
import {
  addDoc,
  collection,
  doc,
  deleteDoc,
  onSnapshot,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import toast from "react-hot-toast";

export default function (movieId?: string) {
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [wishlistItems, setWishlistItems] = useState<any[]>([]);
  const [wishlistDocId, setWishlistDocId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const authUnsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) {
        setIsInWishlist(false);
        setWishlistItems([]);
        setLoading(false);
        return;
      }
      const wishlistRef = collection(db, "wishlist");
      const q = movieId
        ? query(
            wishlistRef,
            where("userId", "==", user.uid),
            where("movieId", "==", movieId),
          )
        : query(wishlistRef, where("userId", "==", user.uid));

      const snapUnsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const data = snapshot.docs.map((doc) => {
            return {
              ...doc.data(),
              id: doc.ref.id,
            } as Movie;
          });
          if (movieId) {
            const exists = !snapshot.empty;
            setIsInWishlist(exists);
            setWishlistDocId(exists ? snapshot.docs[0].id : null);
          } else {
            setWishlistItems(data);
          }
          setLoading(false);
        },
        (error) => {
          console.error("Wishlist hook error:", error);
          setLoading(false);
        },
      );
      return () => snapUnsubscribe();
    });
    return () => authUnsubscribe();
  }, [movieId]);

  const toggleWishlist = async (movie?: Movie) => {
    if (!auth.currentUser) return toast.error("Login first");

    const targetId = movieId || movie?.id;
    if (!targetId) return;
    try {
      if (isInWishlist && wishlistDocId) {
        await deleteDoc(doc(db, "wishlist", wishlistDocId));
        toast.success("Removed from wishlist");
      } else if (movie) {
        await addDoc(collection(db, "wishlist"), {
          movieId: targetId,
          userId: auth.currentUser.uid,
          rating: movie.rating,
          title: movie.title,
          genre: movie.genre,
          year: movie.year,
          posterUrl: movie.posterUrl,
          addedAt: serverTimestamp(),
        });
        toast.success("Added to wishlist");
      }
    } catch (error) {
      toast.error("Failed to add to wishlist");
    }
  };
  return { isInWishlist, wishlistItems, toggleWishlist, loading };
}
