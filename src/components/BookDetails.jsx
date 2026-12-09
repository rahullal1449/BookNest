import { useEffect, useRef } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Calendar,
  Globe,
  Star,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import BookCover from './BookCover';
import { READING_STATUSES } from '../hooks/useReadingList';

export default function BookDetails({
  book,
  isSaved,
  readingStatus,
  onClose,
  onAddBook,
  onRemoveBook,
  onUpdateStatus,
}) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const isOpen = Boolean(book);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      const triggerEl = previousFocusRef.current;
      previousFocusRef.current = null;
      if (triggerEl && document.contains(triggerEl)) {
        triggerEl.focus();
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const getFocusableElements = () => {
      if (!modalRef.current) return [];
      const selector =
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
      return Array.from(modalRef.current.querySelectorAll(selector)).filter(
        (el) => !el.hasAttribute('aria-hidden') && el.getClientRects().length > 0
      );
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key !== 'Tab') return;

      const focusable = getFocusableElements();
      if (focusable.length === 0) {
        e.preventDefault();
        modalRef.current?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (!modalRef.current?.contains(active)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!book) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-details-title"
      aria-describedby="book-details-synopsis"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#17233A]/60 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Container */}
      <div
        ref={modalRef}
        tabIndex={-1}
        className="animate-modal-enter relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#17233A]/15 bg-[#F8F6F0] shadow-2xl focus:outline-none"
      >
        {/* Close Button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close book details"
          className="sticky top-4 float-right mr-4 mt-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#17233A]/15 bg-white text-[#17233A] shadow-sm transition hover:bg-[#EFECE3] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-6 p-6 sm:grid-cols-12 sm:gap-8 sm:p-8">
          {/* Book Cover Column */}
          <div className="sm:col-span-5 flex flex-col items-center">
            <div className="w-48 overflow-hidden rounded-xl border border-[#17233A]/12 bg-white p-2 shadow-lg sm:w-full max-w-[240px]">
              <BookCover
                book={book}
                priority
                size="lg"
                className="aspect-[2/3] w-full"
              />
            </div>

            {typeof book.rating === 'number' && (
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#C5A46D]/40 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#17233A]">
                <Star
                  className="h-3.5 w-3.5 fill-[#C5A46D] text-[#C5A46D]"
                  aria-hidden="true"
                />
                <span>{book.rating.toFixed(1)} / 5.0</span>
                <span className="font-normal text-[#292929]/55">
                  (Sample rating)
                </span>
              </div>
            )}
          </div>

          {/* Metadata & Synopsis Column */}
          <div className="sm:col-span-7 flex flex-col">
            <div className="flex flex-wrap items-center gap-2 pr-8">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#17233A] px-3 py-1 text-xs font-semibold text-[#F8F6F0]">
                <Tag className="h-3 w-3 text-[#C5A46D]" aria-hidden="true" />
                {book.genre}
              </span>
              {isSaved && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#284B3F] px-3 py-1 text-xs font-semibold text-[#F8F6F0]">
                  <BookmarkCheck className="h-3 w-3 text-[#C5A46D]" aria-hidden="true" />
                  {readingStatus}
                </span>
              )}
            </div>

            <h2
              id="book-details-title"
              className="mt-3 font-editorial text-2xl font-bold leading-tight text-[#17233A] sm:text-3xl"
            >
              {book.title}
            </h2>
            <p className="mt-1 text-base font-medium text-[#284B3F]">
              by {book.author}
            </p>

            {/* Quick Facts */}
            <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#17233A]/10 bg-white p-3.5 text-xs">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                <div>
                  <dt className="text-[#292929]/55">Published</dt>
                  <dd className="font-semibold text-[#17233A]">
                    {book.publicationYear}
                  </dd>
                </div>
              </div>

              {book.language && (
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                  <div>
                    <dt className="text-[#292929]/55">Language</dt>
                    <dd className="font-semibold text-[#17233A] line-clamp-1">
                      {book.language}
                    </dd>
                  </div>
                </div>
              )}
            </dl>

            {/* Description */}
            <div className="mt-5">
              <h3 className="text-xs font-semibold tracking-[0.15em] text-[#17233A]/70 uppercase">
                Synopsis
              </h3>
              <p
                id="book-details-synopsis"
                className="mt-2 text-sm leading-relaxed text-[#292929]/85 sm:text-[15px]"
              >
                {book.description}
              </p>
            </div>

            {/* Reading List Actions */}
            <div className="mt-6 border-t border-[#17233A]/10 pt-5">
              {!isSaved ? (
                <button
                  type="button"
                  onClick={() => onAddBook(book)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#17233A] px-5 py-3 text-sm font-semibold text-[#F8F6F0] shadow-sm transition hover:bg-[#284B3F] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
                >
                  <Bookmark className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>Add to Reading List</span>
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <label
                      htmlFor="modal-reading-status"
                      className="text-xs font-semibold tracking-wide text-[#17233A] uppercase"
                    >
                      Reading Status
                    </label>
                    <select
                      id="modal-reading-status"
                      value={readingStatus || 'Want to Read'}
                      onChange={(e) => onUpdateStatus(book, e.target.value)}
                      className="rounded-xl border border-[#17233A]/15 bg-white px-3 py-2 text-sm font-medium text-[#17233A] focus:border-[#C5A46D] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]/35"
                    >
                      {READING_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveBook(book)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#17233A]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#17233A] transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove from Reading List</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
