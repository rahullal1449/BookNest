import { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';

export default function BookCover({
  book,
  className = '',
  priority = false,
  size = 'md',
}) {
  const [imgStatus, setImgStatus] = useState(
    book?.coverImage ? 'loading' : 'fallback'
  );

  useEffect(() => {
    setImgStatus(book?.coverImage ? 'loading' : 'fallback');
  }, [book?.coverImage, book?.id]);

  const bgColor = book?.palette?.bg || '#17233A';
  const accentColor = book?.palette?.accent || '#C5A46D';

  const titleSizeClass =
    size === 'lg'
      ? 'text-xl sm:text-2xl leading-tight'
      : size === 'sm'
      ? 'text-xs leading-snug'
      : 'text-base leading-snug';

  const authorSizeClass =
    size === 'lg' ? 'text-xs' : size === 'sm' ? 'text-[10px]' : 'text-[11px]';

  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-[#EFECE3] shadow-sm select-none ${className}`}
    >
      {/* Subtle spine crease effect */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-2.5 bg-gradient-to-r from-black/20 via-black/5 to-transparent"
      />

      {book?.coverImage && imgStatus !== 'fallback' && (
        <img
          src={book.coverImage}
          alt={`Cover of ${book.title} by ${book.author}`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth < 10) {
              setImgStatus('fallback');
            } else {
              setImgStatus('loaded');
            }
          }}
          onError={() => setImgStatus('fallback')}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            imgStatus === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Editorial clothbound fallback & loading placeholder */}
      {imgStatus !== 'loaded' && (
        <div
          style={{ backgroundColor: bgColor }}
          className="cover-linen-texture absolute inset-0 flex flex-col justify-between p-3 text-[#F8F6F0]"
          aria-hidden={imgStatus === 'loading'}
        >
          {/* Decorative inner foil border */}
          <div
            style={{ borderColor: `${accentColor}55` }}
            className="flex h-full flex-col justify-between rounded border p-2.5"
          >
            <div className="flex items-start justify-between gap-1.5">
              <span
                style={{ color: accentColor }}
                className="text-[8px] font-semibold uppercase leading-tight tracking-[0.07em]"
              >
                {book?.genre || 'Library'}
              </span>
              <BookOpen
                style={{ color: accentColor }}
                className="h-3 w-3 shrink-0 opacity-85"
                aria-hidden="true"
              />
            </div>

            <div className="my-auto py-1">
              <p
                className={`font-editorial font-semibold tracking-tight text-[#F8F6F0] line-clamp-3 ${titleSizeClass}`}
              >
                {book?.title}
              </p>
              <div
                style={{ backgroundColor: accentColor }}
                className="my-2 h-px w-8 opacity-75"
              />
              <p
                className={`font-sans font-medium text-[#EFECE3]/85 line-clamp-1 ${authorSizeClass}`}
              >
                {book?.author}
              </p>
            </div>

            <div className="flex items-center justify-between text-[9px] tracking-widest text-[#EFECE3]/60 uppercase">
              <span>BookNest</span>
              {book?.publicationYear && <span>{book.publicationYear}</span>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
