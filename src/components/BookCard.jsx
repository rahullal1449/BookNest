import { Bookmark, BookmarkCheck, Eye, Star } from 'lucide-react';
import BookCover from './BookCover';

export default function BookCard({
  book,
  isSaved,
  readingStatus,
  onToggleSave,
  onViewDetails,
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#17233A]/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A46D]/60 hover:shadow-lg hover:shadow-[#17233A]/8">
      {/* Cover Frame */}
      <div className="relative bg-[#EFECE3]/70 p-5 pb-4">
        <button
          type="button"
          onClick={() => onViewDetails(book)}
          className="relative mx-auto block w-36 overflow-hidden rounded-lg shadow-md transition-transform duration-300 group-hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
          aria-label={`View details for ${book.title}`}
        >
          <BookCover book={book} className="aspect-[2/3] w-full" />
        </button>

        {/* Saved Status Pill */}
        {isSaved && (
          <span
            className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#284B3F] px-2.5 py-1 text-[11px] font-semibold text-[#F8F6F0] shadow-xs"
            title={`Saved as ${readingStatus}`}
          >
            <BookmarkCheck className="h-3 w-3 text-[#C5A46D]" aria-hidden="true" />
            <span>{readingStatus === 'Completed' ? 'Completed' : 'Saved'}</span>
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 pt-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-md bg-[#EFECE3] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#17233A]">
            {book.genre}
          </span>
          <span className="text-xs font-medium text-[#292929]/55">
            {book.publicationYear}
          </span>
        </div>

        <h3 className="font-editorial text-xl font-bold leading-snug text-[#17233A] line-clamp-2">
          <button
            type="button"
            onClick={() => onViewDetails(book)}
            className="text-left transition-colors hover:text-[#284B3F] focus:outline-none focus:underline"
          >
            {book.title}
          </button>
        </h3>

        <p className="mt-1 text-sm font-medium text-[#292929]/75 line-clamp-1">
          {book.author}
        </p>

        {/* Rating (only rendered when grounded in sample data) */}
        <div className="mt-3 min-h-[1.25rem]">
          {typeof book.rating === 'number' && (
            <div
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#17233A]"
              title="Sample catalog rating"
            >
              <Star
                className="h-3.5 w-3.5 fill-[#C5A46D] text-[#C5A46D]"
                aria-hidden="true"
              />
              <span>{book.rating.toFixed(1)}</span>
              <span className="font-normal text-[#292929]/50">sample rating</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto flex items-center gap-2 border-t border-[#17233A]/8 pt-4">
          <button
            type="button"
            onClick={() => onToggleSave(book)}
            aria-pressed={isSaved}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#C5A46D] ${
              isSaved
                ? 'border border-[#284B3F]/25 bg-[#284B3F]/10 text-[#284B3F] hover:bg-[#284B3F]/15'
                : 'bg-[#17233A] text-[#F8F6F0] hover:bg-[#284B3F]'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>In Reading List</span>
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                <span>Add to List</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onViewDetails(book)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#17233A]/15 bg-[#F8F6F0] px-3 py-2.5 text-xs font-semibold text-[#17233A] transition hover:border-[#C5A46D] hover:bg-[#EFECE3] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
            aria-label={`View details for ${book.title}`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Details</span>
          </button>
        </div>
      </div>
    </article>
  );
}
