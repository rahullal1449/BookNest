import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, onClear, inputRef }) {
  return (
    <div className="relative w-full">
      <Search
        className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#17233A]/55"
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by book title, author, or genre..."
        aria-label="Search books by title, author, or genre"
        className="w-full rounded-xl border border-[#17233A]/15 bg-white py-3 pr-11 pl-11 text-sm text-[#292929] shadow-xs transition placeholder:text-[#292929]/45 focus:border-[#C5A46D] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]/35"
      />
      {value && (
        <button
          type="button"
          onClick={onClear}
          className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1.5 text-[#292929]/55 transition hover:bg-[#EFECE3] hover:text-[#17233A] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
          aria-label="Clear search query"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
