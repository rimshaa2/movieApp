import Link from "next/link";
import { Movie } from "../types";
import { BsPencilSquare, BsTrash, BsHeart, BsHeartFill } from "react-icons/bs";
import useMovies from "../hooks/useMovies";

import { useAuth } from "../context/AuthContext";
import useWishlist from "../hooks/useWishlist";
import ButtonIcon from "./ui/ButtonIcon";

export default function MovieCard({
  movie,
  onEdit,
  isWishlistPage = false,
}: {
  movie: Movie;
  onEdit: (movie: Movie) => void;
  isWishlistPage?: boolean;
}) {
  const { posterUrl, title, genre, year, rating } = movie;
  const { user } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist(movie.id);
  const { deleteMovie } = useMovies();

  const handleDelete = async (e: React.MouseEvent) => {
    const collectionName = isWishlistPage ? "wishlist" : "userMovies";
    deleteMovie(movie.id, collectionName);
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onEdit(movie);
  };

  if (!movie) {
    return <p className="text-center text-gray-400 mt-10">No movies found.</p>;
  }
  const detailid = isWishlistPage ? movie.movieId : movie.id;

  console.log(movie);
  return (
    <Link href={`/movies/${detailid}`} className="group block">
      <div className="group relative aspect-2/3 rounded-2xl overflow-hidden mb-3 bg-gray-800">
        <img
          src={posterUrl !== "N/A" ? posterUrl : "/placeholder.jpg"}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          alt={title}
        />
        {user && (
          <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <ButtonIcon
              intent="primary"
              icon={<BsPencilSquare />}
              onClick={handleEdit}
            />

            <ButtonIcon
              intent="danger"
              size="sm"
              onClick={handleDelete}
              icon={<BsTrash />}
            />

            <ButtonIcon
              intent="wishlist"
              onClick={() => toggleWishlist(movie)}
              icon={
                isInWishlist || isWishlistPage ? (
                  <BsHeartFill className="text-yellow-500" />
                ) : (
                  <BsHeart />
                )
              }
              isActive={isInWishlist}
            />
          </div>
        )}

        <div className="absolute bottom-4 right-4 bg-orange-500 text-white font-bold py-1 px-3 rounded-full text-xs shadow-xl group-hover:right-6 transition-all duration-500">
          {rating ?? "8.3"}
        </div>
      </div>
      <div>
        <h3 className="font-bold text-sm truncate text-emerald-600 group-hover:text-emerald-400 transition-colors capitalize">
          {title}
        </h3>
        <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-tight">
          {genre} • {year}
        </p>
      </div>
    </Link>
  );
}
