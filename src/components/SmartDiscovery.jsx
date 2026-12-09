import { useState, useMemo } from 'react';
import { Sparkles, Check } from 'lucide-react';
import BookCard from './BookCard';

export default function SmartDiscovery({
  books,
  interests,
  isSaved,
  getStatus,
  onToggleSave,
  onViewDetails,
}) {
  const [selectedInterests, setSelectedInterests] = useState(['personal-growth']);

  const toggleInterest = (interestId) => {
    setSelectedInterests((prev) => {
      if (prev.includes(interestId)) {
        // Keep at least one interest selected so the recommendation shelf stays populated
        if (prev.length === 1) return prev;
        return prev.filter((id) => id !== interestId);
      }
      return [...prev, interestId];
    });
  };

  const recommendedBooks = useMemo(() => {
    return books
      .map((book) => {
        const matchCount = selectedInterests.reduce(
          (acc, interestId) =>
            acc + (book.interests?.includes(interestId) ? 1 : 0),
          0
        );
        return { book, matchCount };
      })
      .filter((entry) => entry.matchCount > 0)
      .sort((a, b) => {
        if (b.matchCount !== a.matchCount) {
          return b.matchCount - a.matchCount;
        }
        return (b.book.rating ?? 0) - (a.book.rating ?? 0);
      })
      .slice(0, 4)
      .map((entry) => entry.book);
  }, [books, selectedInterests]);

  const activeInterestObjects = interests.filter((i) =>
    selectedInterests.includes(i.id)
  );

  return (
    <section
      id="discovery"
      className="border-b border-[#17233A]/10 bg-[#F8F6F0] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#284B3F] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
            <span>Guided Discovery</span>
          </div>
          <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[#17233A] sm:text-4xl">
            Find Your Next Favourite
          </h2>
          <p className="mt-2 text-sm text-[#292929]/75 sm:text-base">
            Select one or more reading interests below to surface matching titles
            from the BookNest catalog.
          </p>
        </div>

        {/* Interest Selector Pills */}
        <div
          role="group"
          aria-label="Select reading interests"
          className="flex flex-wrap gap-2.5"
        >
          {interests.map((interest) => {
            const active = selectedInterests.includes(interest.id);
            return (
              <button
                key={interest.id}
                type="button"
                onClick={() => toggleInterest(interest.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C5A46D] ${
                  active
                    ? 'border-[#284B3F] bg-[#284B3F] text-[#F8F6F0] shadow-sm'
                    : 'border-[#17233A]/12 bg-white text-[#17233A] hover:border-[#C5A46D] hover:bg-[#EFECE3]/60'
                }`}
              >
                {active && (
                  <Check className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                )}
                <span>{interest.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Interest Context + Transparent Rule-Based Note */}
        <div className="mt-4 flex flex-col justify-between gap-2 rounded-xl border border-[#17233A]/10 bg-[#EFECE3]/60 px-4 py-3 text-xs text-[#292929]/75 sm:flex-row sm:items-center">
          <p>
            Matching{' '}
            <strong className="text-[#17233A]">
              {activeInterestObjects.map((i) => i.label).join(', ')}
            </strong>
            {activeInterestObjects.length === 1 &&
              ` — ${activeInterestObjects[0].description}`}
          </p>
          <span className="shrink-0 font-medium text-[#284B3F]">
            Rule-based catalog matching (sample metadata)
          </span>
        </div>

        {/* Recommended Books Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recommendedBooks.map((book) => (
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
