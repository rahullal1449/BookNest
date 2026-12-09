import { Compass } from 'lucide-react';
import BookCard from './BookCard';

export default function FeaturedBooks({
  books,
  isSaved,
  getStatus,
  onToggleSave,
  onViewDetails,
  onExploreAll,
}) {
  return (
    <section className="border-b border-[#17233A]/10 bg-[#EFECE3]/45 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#284B3F] uppercase">
              Curated Selection
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[#17233A] sm:text-4xl">
              Handpicked for Curious Minds
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#292929]/75 sm:text-base">
              Timeless classics and modern essentials chosen to spark thoughtful
              reading across fiction, science, philosophy, and personal mastery.
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreAll}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-[#17233A]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#17233A] shadow-xs transition hover:border-[#C5A46D] hover:bg-[#F8F6F0] focus:outline-none focus:ring-2 focus:ring-[#C5A46D] sm:self-auto"
          >
            <Compass className="h-4 w-4 text-[#284B3F]" aria-hidden="true" />
            <span>Browse Full Catalog</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
      </div>
    </section>
  );
}
