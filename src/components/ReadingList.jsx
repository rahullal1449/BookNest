import { useState, useMemo } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  Trash2,
} from 'lucide-react';
import BookCover from './BookCover';
import { READING_STATUSES } from '../hooks/useReadingList';

const STATUS_BADGE_STYLES = {
  'Want to Read': 'bg-[#EFECE3] text-[#17233A] border-[#17233A]/15',
  'Currently Reading': 'bg-[#C5A46D]/20 text-[#17233A] border-[#C5A46D]/50',
  Completed: 'bg-[#284B3F]/15 text-[#284B3F] border-[#284B3F]/30',
};

export default function ReadingList({
  books,
  readingList,
  onUpdateStatus,
  onRemoveBook,
  onViewDetails,
  onExploreBooks,
}) {
  const [statusFilter, setStatusFilter] = useState('All');

  const bookMap = useMemo(() => {
    const map = new Map();
    books.forEach((b) => map.set(b.id, b));
    return map;
  }, [books]);

  const savedEntries = useMemo(() => {
    return readingList
      .map((entry) => {
        const book = bookMap.get(entry.bookId);
        return book ? { ...entry, book } : null;
      })
      .filter(Boolean);
  }, [readingList, bookMap]);

  const statusCounts = useMemo(() => {
    const counts = {
      All: savedEntries.length,
      'Want to Read': 0,
      'Currently Reading': 0,
      Completed: 0,
    };
    savedEntries.forEach((item) => {
      if (counts[item.status] !== undefined) {
        counts[item.status] += 1;
      }
    });
    return counts;
  }, [savedEntries]);

  const filteredEntries = useMemo(() => {
    if (statusFilter === 'All') return savedEntries;
    return savedEntries.filter((entry) => entry.status === statusFilter);
  }, [savedEntries, statusFilter]);

  return (
    <section
      id="reading-list"
      className="border-b border-[#17233A]/10 bg-[#EFECE3]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#284B3F] uppercase">
              Personal Shelf
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[#17233A] sm:text-4xl">
              My Reading List
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#292929]/75 sm:text-base">
              Organize your saved titles by reading stage. Your collection is stored
              locally in your browser so it stays ready whenever you return.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#17233A]/12 bg-white px-4 py-2 text-xs font-semibold text-[#17233A] shadow-2xs">
              <Bookmark className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
              <span>
                <strong>{savedEntries.length}</strong>{' '}
                {savedEntries.length === 1 ? 'book' : 'books'} saved
              </span>
            </div>
          </div>
        </div>

        {savedEntries.length === 0 ? (
          /* Empty Reading List State */
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#17233A]/20 bg-white/85 px-6 py-16 text-center shadow-xs">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFECE3] text-[#17233A]">
              <BookOpen className="h-7 w-7 text-[#C5A46D]" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-editorial text-2xl font-bold text-[#17233A]">
              Your reading list is waiting for its first story
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#292929]/70">
              Browse the catalog and click <strong>Add to List</strong> on any book
              you want to read, track what you are currently reading, or mark finished
              favorites.
            </p>
            <button
              type="button"
              onClick={onExploreBooks}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#17233A] px-6 py-3 text-sm font-semibold text-[#F8F6F0] shadow-sm transition hover:bg-[#284B3F] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
            >
              <Compass className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
              <span>Explore Books</span>
            </button>
          </div>
        ) : (
          <>
            {/* Status Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter reading list by status"
              className="mb-6 flex flex-wrap gap-2"
            >
              {['All', ...READING_STATUSES].map((tab) => {
                const active = statusFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStatusFilter(tab)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#C5A46D] sm:text-sm ${
                      active
                        ? 'border-[#17233A] bg-[#17233A] text-[#F8F6F0] shadow-xs'
                        : 'border-[#17233A]/12 bg-white text-[#292929]/80 hover:border-[#C5A46D] hover:text-[#17233A]'
                    }`}
                  >
                    <span>{tab}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        active
                          ? 'bg-[#C5A46D] text-[#17233A]'
                          : 'bg-[#EFECE3] text-[#17233A]/75'
                      }`}
                    >
                      {statusCounts[tab]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Filtered Empty Tab State */}
            {filteredEntries.length === 0 ? (
              <div className="rounded-2xl border border-[#17233A]/10 bg-white px-6 py-12 text-center">
                <p className="font-editorial text-xl font-semibold text-[#17233A]">
                  No books marked &ldquo;{statusFilter}&rdquo; yet
                </p>
                <p className="mt-1 text-sm text-[#292929]/70">
                  Update a book&apos;s reading status below or view all saved books.
                </p>
                <button
                  type="button"
                  onClick={() => setStatusFilter('All')}
                  className="mt-4 rounded-xl border border-[#17233A]/15 bg-[#F8F6F0] px-4 py-2 text-xs font-semibold text-[#17233A] transition hover:border-[#C5A46D]"
                >
                  Show All Saved ({savedEntries.length})
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {filteredEntries.map(({ book, status }) => (
                  <article
                    key={book.id}
                    className="flex flex-col gap-4 rounded-2xl border border-[#17233A]/10 bg-white p-4 shadow-xs transition hover:border-[#C5A46D]/60 hover:shadow-md sm:flex-row sm:items-center sm:p-5"
                  >
                    <button
                      type="button"
                      onClick={() => onViewDetails(book)}
                      className="mx-auto w-24 shrink-0 overflow-hidden rounded-lg shadow-sm transition hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-[#C5A46D] sm:mx-0"
                      aria-label={`View details for ${book.title}`}
                    >
                      <BookCover
                        book={book}
                        size="sm"
                        className="aspect-[2/3] w-full"
                      />
                    </button>

                    <div className="flex flex-1 flex-col justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold tracking-wider text-[#284B3F] uppercase">
                            {book.genre} · {book.publicationYear}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                              STATUS_BADGE_STYLES[status] || STATUS_BADGE_STYLES['Want to Read']
                            }`}
                          >
                            {status === 'Completed' ? (
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            ) : status === 'Currently Reading' ? (
                              <BookOpen className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <Clock className="h-3 w-3" aria-hidden="true" />
                            )}
                            <span>{status}</span>
                          </span>
                        </div>

                        <h3 className="mt-1 font-editorial text-xl font-bold leading-snug text-[#17233A]">
                          <button
                            type="button"
                            onClick={() => onViewDetails(book)}
                            className="text-left hover:text-[#284B3F] focus:outline-none focus:underline"
                          >
                            {book.title}
                          </button>
                        </h3>
                        <p className="text-sm text-[#292929]/75">{book.author}</p>
                      </div>

                      {/* Controls */}
                      <div className="flex flex-wrap items-center gap-2 border-t border-[#17233A]/8 pt-3">
                        <label
                          htmlFor={`status-${book.id}`}
                          className="sr-only"
                        >
                          Reading status for {book.title}
                        </label>
                        <select
                          id={`status-${book.id}`}
                          value={status}
                          onChange={(e) => onUpdateStatus(book, e.target.value)}
                          className="flex-1 min-w-[150px] rounded-xl border border-[#17233A]/15 bg-[#F8F6F0] px-3 py-2 text-xs font-semibold text-[#17233A] focus:border-[#C5A46D] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]/35"
                        >
                          {READING_STATUSES.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => onViewDetails(book)}
                          className="inline-flex items-center gap-1 rounded-xl border border-[#17233A]/15 bg-white px-3 py-2 text-xs font-semibold text-[#17233A] transition hover:border-[#C5A46D] hover:bg-[#EFECE3] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
                          aria-label={`Inspect ${book.title}`}
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Details</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onRemoveBook(book)}
                          className="inline-flex items-center gap-1 rounded-xl border border-[#17233A]/12 bg-white px-3 py-2 text-xs font-semibold text-[#292929]/75 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
                          aria-label={`Remove ${book.title} from reading list`}
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="sr-only sm:not-sr-only">Remove</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
