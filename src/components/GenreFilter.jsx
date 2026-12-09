export default function GenreFilter({
  genres,
  selectedGenre,
  onSelectGenre,
  genreCounts,
}) {
  return (
    <div id="genres" className="scroll-mt-24">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold tracking-[0.15em] text-[#17233A]/70 uppercase">
          Browse by Genre
        </span>
        {selectedGenre !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectGenre('All')}
            className="text-xs font-semibold text-[#284B3F] underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
          >
            Show all genres
          </button>
        )}
      </div>

      <div
        role="group"
        aria-label="Filter books by genre"
        className="flex flex-wrap gap-2"
      >
        {genres.map((genre) => {
          const active = selectedGenre === genre;
          const count = genreCounts[genre] ?? 0;

          return (
            <button
              key={genre}
              type="button"
              onClick={() => onSelectGenre(genre)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C5A46D] sm:text-sm ${
                active
                  ? 'border-[#17233A] bg-[#17233A] text-[#F8F6F0] shadow-xs'
                  : 'border-[#17233A]/12 bg-white text-[#292929]/80 hover:border-[#C5A46D] hover:bg-[#EFECE3]/70 hover:text-[#17233A]'
              }`}
            >
              <span>{genre}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  active
                    ? 'bg-[#C5A46D] text-[#17233A]'
                    : 'bg-[#EFECE3] text-[#17233A]/70'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
