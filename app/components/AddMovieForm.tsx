"use client";
import { Movie } from "../types";
import useMovieForm from "../hooks/useMovieForm";

interface AddMovieFormProps {
  onClose: () => void;
  editData: Movie | null;
}

export default function AddMovieForm({ onClose, editData }: AddMovieFormProps) {
  const { movieData, loading, handleChange, submitForm } = useMovieForm(
    editData,
    onClose,
  );

  const labelStyle =
    "text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1 block";
  const inputStyle =
    "w-full text-gray-300 bg-[#12181f] border border-gray-800 rounded-xl p-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-gray-600";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <form
        onSubmit={submitForm}
        className="bg-[#101113] p-8 rounded-3xl border border-white/5 w-full max-w-2xl shadow-2xl space-y-6 my-auto"
      >
        <div className="flex justify-between items-center border-b border-white/5 pb-4">
          <h2 className="text-2xl font-bold text-emerald-400 tracking-tight">
            {editData ? "Edit Movie" : "New Movie"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors text-xl"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className={labelStyle}>Movie title</label>
            <input
              name="title"
              type="text"
              placeholder="e.g. Inception"
              className={inputStyle}
              value={movieData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className={labelStyle}>year</label>
            <input
              name="year"
              type="number"
              placeholder="2010"
              className={inputStyle}
              value={movieData.year}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className={labelStyle}>Rating</label>
            <input
              name="rating"
              type="text"
              placeholder="8.8"
              className={inputStyle}
              value={movieData.rating}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className={labelStyle}>Genre</label>
            <input
              name="genre"
              type="text"
              placeholder="Action, Sci-Fi"
              className={inputStyle}
              value={movieData.genre}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className={labelStyle}>poster URL</label>
            <input
              name="posterUrl"
              type="text"
              placeholder="https://..."
              className={inputStyle}
              value={movieData.posterUrl}
              onChange={handleChange}
            />
          </div>

          <div className="md:col-span-2">
            <label className={labelStyle}>Cast</label>
            <input
              name="cast"
              type="text"
              placeholder="Leonardo DiCaprio, Joseph Gordon-Levitt"
              className={inputStyle}
              value={movieData.cast}
              onChange={handleChange}
            />
          </div>

          <div className="md:col-span-2">
            <label className={labelStyle}>Plot Summary</label>
            <textarea
              name="plot"
              rows={3}
              placeholder="Brief description of the movie..."
              className={`${inputStyle} resize-none`}
              value={movieData.plot}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-500 text-[#12181f] font-bold py-4 rounded-xl hover:bg-emerald-400 transition-all disabled:opacity-50 active:scale-[0.98] shadow-lg shadow-emerald-500/10"
        >
          {loading
            ? "SAVING TO LIBRARY..."
            : editData
              ? "UPDATE MOVIE"
              : "ADD MOVIE TO COLLECTION"}
        </button>
      </form>
    </div>
  );
}
