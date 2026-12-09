import { ArrowRight, Bookmark, Sparkles } from 'lucide-react';
import BookCover from './BookCover';

export default function Hero({
  heroBooks,
  totalBooks,
  totalGenres,
  readingListCount,
  onExploreClick,
  onReadingListClick,
  onSelectBook,
}) {
  return (
    <section
      id="home"
      className="editorial-paper-grid relative overflow-hidden border-b border-[#17233A]/10 bg-[#F8F6F0] py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle literary decorative ornament */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#C5A46D]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-[#284B3F]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy */}
          <div className="lg:col-span-7 animate-fade-up">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/45 bg-[#EFECE3]/90 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#17233A] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
              <span>Discover. Explore. Read. Organize.</span>
            </div>

            <h1 className="font-editorial text-4xl font-bold leading-[1.08] tracking-tight text-[#17233A] sm:text-5xl lg:text-6xl">
              Every Great Story Begins with a{' '}
              <span className="italic text-[#284B3F] underline decoration-[#C5A46D]/60 decoration-2 underline-offset-8">
                Discovery
              </span>
              .
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#292929]/85 sm:text-lg">
              Explore a world of stories, discover your next favourite book, and
              build a reading collection that inspires you.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreClick}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#17233A] px-6 py-3.5 text-sm font-semibold text-[#F8F6F0] shadow-md shadow-[#17233A]/15 transition duration-200 hover:-translate-y-0.5 hover:bg-[#284B3F] focus:outline-none focus:ring-2 focus:ring-[#C5A46D] focus:ring-offset-2 focus:ring-offset-[#F8F6F0]"
              >
                <span>Explore Books</span>
                <ArrowRight
                  className="h-4 w-4 text-[#C5A46D] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onReadingListClick}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#17233A]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#17233A] shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#C5A46D] hover:bg-[#EFECE3]/60 focus:outline-none focus:ring-2 focus:ring-[#C5A46D] focus:ring-offset-2 focus:ring-offset-[#F8F6F0]"
              >
                <Bookmark className="h-4 w-4 text-[#284B3F]" aria-hidden="true" />
                <span>My Reading List</span>
                {readingListCount > 0 && (
                  <span className="rounded-full bg-[#EFECE3] px-2 py-0.5 text-xs font-bold text-[#17233A]">
                    {readingListCount}
                  </span>
                )}
              </button>
            </div>

            {/* Grounded Catalog Summary Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#17233A]/10 pt-6 text-sm">
              <div>
                <p className="font-editorial text-2xl font-bold text-[#17233A]">
                  {totalBooks}
                </p>
                <p className="text-xs font-medium tracking-wide text-[#292929]/65 uppercase">
                  Curated Books
                </p>
              </div>
              <div className="h-8 w-px bg-[#17233A]/12" aria-hidden="true" />
              <div>
                <p className="font-editorial text-2xl font-bold text-[#17233A]">
                  {totalGenres}
                </p>
                <p className="text-xs font-medium tracking-wide text-[#292929]/65 uppercase">
                  Literary Genres
                </p>
              </div>
              <div className="h-8 w-px bg-[#17233A]/12" aria-hidden="true" />
              <div>
                <p className="font-editorial text-2xl font-bold text-[#284B3F]">
                  {readingListCount}
                </p>
                <p className="text-xs font-medium tracking-wide text-[#292929]/65 uppercase">
                  Saved in Your List
                </p>
              </div>
            </div>
          </div>

          {/* Curated Featured Cover Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-2xl border border-[#17233A]/10 bg-[#EFECE3]/75 p-5 shadow-lg shadow-[#17233A]/8 sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#17233A]/10 pb-3">
                <span className="text-xs font-semibold tracking-[0.16em] text-[#17233A]/75 uppercase">
                  Editorial Shelf
                </span>
                <span className="text-xs font-medium text-[#284B3F]">
                  Click any cover to inspect
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {heroBooks.slice(0, 4).map((book, idx) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => onSelectBook(book)}
                    className={`group text-left transition duration-300 hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-[#C5A46D] rounded-xl ${
                      idx % 2 === 1 ? 'sm:translate-y-3' : ''
                    }`}
                    aria-label={`View details for ${book.title} by ${book.author}`}
                  >
                    <div className="overflow-hidden rounded-lg border border-[#17233A]/10 bg-white p-1.5 shadow-sm transition-shadow group-hover:shadow-md">
                      <BookCover
                        book={book}
                        priority={idx < 2}
                        size="sm"
                        className="aspect-[2/3] w-full"
                      />
                    </div>
                    <p className="mt-2 truncate font-editorial text-sm font-semibold text-[#17233A] group-hover:text-[#284B3F]">
                      {book.title}
                    </p>
                    <p className="truncate text-xs text-[#292929]/65">{book.author}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
