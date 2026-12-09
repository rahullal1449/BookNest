import { ArrowUpDown, BookX, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import SearchBar from './SearchBar';
import GenreFilter from './GenreFilter';
import BookCard from './BookCard';

export const SORT_OPTIONS = [
  { value: 'title-asc', label: 'Title: A–Z' },
  { value: 'title-desc', label: 'Title: Z–A' },
  { value: 'newest', label: 'Newest Publications' },
  { value: 'highest-rated', label: 'Highest Rated' },
];

export default function BookGrid({
  books,
  totalCatalogCount,
  genres,
  genreCounts,
  searchQuery,
  onSearchChange,
  selectedGenre,
  onSelectGenre,
  sortBy,
  onSortChange,
  onClearFilters,
  isSaved,
  getStatus,
  onToggleSave,
  onViewDetails,
  searchInputRef,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedGenre !== 'All' || sortBy !== 'title-asc';

  return (
    <section
      id="explore"
      className="border-b border-[#17233A]/10 bg-[#F8F6F0] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#284B3F] uppercase">
              Explore Library
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[#17233A] sm:text-4xl">
              Explore the BookNest Catalog
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#292929]/75 sm:text-base">
              Search across titles, authors, and genres, filter by category, or sort
              to uncover your next great read.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#17233A]/10 bg-[#EFECE3]/80 px-4 py-2 text-xs font-semibold text-[#17233A] md:self-auto">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#284B3F]" aria-hidden="true" />
            <span>
              Showing <strong className="text-[#17233A]">{books.length}</strong> of{' '}
              {totalCatalogCount} books
            </span>
          </div>
        </div>

        {/* Search + Sort Bar */}
        <div className="rounded-2xl border border-[#17233A]/10 bg-[#EFECE3]/60 p-4 sm:p-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="flex-1">
              <SearchBar
                value={searchQuery}
                onChange={onSearchChange}
                onClear={() => onSearchChange('')}
                inputRef={searchInputRef}
              />
            </div>

            <div className="flex items-center gap-2 sm:w-auto">
              <label
                htmlFor="catalog-sort"
                className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#17233A]"
              >
                <ArrowUpDown className="h-3.5 w-3.5 text-[#284B3F]" aria-hidden="true" />
                <span>Sort:</span>
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                className="w-full rounded-xl border border-[#17233A]/15 bg-white px-3.5 py-3 text-sm font-medium text-[#17233A] shadow-xs transition focus:border-[#C5A46D] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]/35 md:w-52"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Genre Filter */}
          <div className="mt-5 border-t border-[#17233A]/10 pt-5">
            <GenreFilter
              genres={genres}
              selectedGenre={selectedGenre}
              onSelectGenre={onSelectGenre}
              genreCounts={genreCounts}
            />
          </div>

          {/* Active Filter Indicators */}
          {hasActiveFilters && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#17233A]/10 pt-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-[#292929]/65">Active filters:</span>
                {searchQuery.trim() !== '' && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-medium text-[#17233A] ring-1 ring-[#17233A]/15 transition hover:bg-[#F8F6F0]"
                  >
                    <span>Search: &ldquo;{searchQuery.trim()}&rdquo;</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {selectedGenre !== 'All' && (
                  <button
                    type="button"
                    onClick={() => onSelectGenre('All')}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-medium text-[#17233A] ring-1 ring-[#17233A]/15 transition hover:bg-[#F8F6F0]"
                  >
                    <span>Genre: {selectedGenre}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {sortBy !== 'title-asc' && (
                  <button
                    type="button"
                    onClick={() => onSortChange('title-asc')}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-medium text-[#17233A] ring-1 ring-[#17233A]/15 transition hover:bg-[#F8F6F0]"
                  >
                    <span>
                      Sort: {SORT_OPTIONS.find((s) => s.value === sortBy)?.label}
                    </span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onClearFilters}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#284B3F] transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear all filters</span>
              </button>
            </div>
          )}
        </div>

        {/* Book Grid or Empty State */}
        {books.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isSaved={isSaved(book.id)}
                readingStatus={getStatus(book.id)}
                onToggleSave={onToggleSave}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#17233A]/20 bg-white/80 px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFECE3] text-[#17233A]">
              <BookX className="h-7 w-7 text-[#C5A46D]" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-editorial text-2xl font-bold text-[#17233A]">
              No matching books found
            </h3>
            <p className="mt-2 max-w-md text-sm text-[#292929]/70">
              We could not find any titles matching{' '}
              {searchQuery ? (
                <span className="font-semibold text-[#17233A]">
                  &ldquo;{searchQuery}&rdquo;
                </span>
              ) : (
                'your selected filters'
              )}
              . Try clearing filters or searching another author or genre.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#17233A] px-5 py-2.5 text-sm font-semibold text-[#F8F6F0] transition hover:bg-[#284B3F] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
            >
              <RotateCcw className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
              <span>Reset Search &amp; Filters</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
