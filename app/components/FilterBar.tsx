export default function FilterBar({
  movies,
  filterProps,
}: {
  movies: any[];
  filterProps: any;
}) {
  const uniqueYears = Array.from(new Set(movies.map((m) => m.year)))
    .sort()
    .reverse();
  const genres = [
    "All",
    "Comedy",
    "Drama",
    "Sci-fi",
    "Horror",
    "Crime",
    "Adventure",
  ];
  const selectedStyles =
    "bg-[#12181f] text-gray-300 text-xs font-bold border border-gray-800 rounded-xl px-4 py-2 outline-none focus:border-emerald-500 transition-all cursor-pointer";
  return (
    <div className="flex flex-wrap gap-4 mb-4 items-center justify-center bg-gray-900 p-4 rounded-2xl ">
      <select
        className={selectedStyles}
        onChange={(e) => filterProps.setGenre(e.target.value)}
      >
        <option>All Genres</option>
        {genres.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
      <select
        className={selectedStyles}
        onChange={(e) => filterProps.setYear(e.target.value)}
      >
        <option>All Years</option>
        {uniqueYears.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
      <select
        className={selectedStyles}
        onChange={(e) => filterProps.setSortBy(e.target.value)}
      >
        <option value="newest">Latest Added</option>
        <option value="oldest">Oldest Added</option>
      </select>
    </div>
  );
}
