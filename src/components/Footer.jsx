import { BookOpen, Bookmark, Heart } from 'lucide-react';

export default function Footer({
  genres,
  readingListCount,
  onNavigate,
  onSelectGenre,
}) {
  const exploreGenres = genres.filter((g) => g !== 'All');

  return (
    <footer className="bg-[#17233A] text-[#F8F6F0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#284B3F] text-[#C5A46D]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-editorial text-2xl font-bold tracking-tight text-[#F8F6F0]">
                BookNest
              </span>
            </a>

            <p className="mt-3 text-sm font-semibold tracking-wide text-[#C5A46D]">
              Discover. Explore. Read. Organize.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#EFECE3]/75">
              A quiet editorial digital library designed for discovering remarkable
              stories, exploring genres, and organizing your personal reading journey.
            </p>

            <button
              type="button"
              onClick={() => onNavigate('reading-list')}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#C5A46D]/40 bg-[#F8F6F0]/5 px-4 py-2 text-xs font-semibold text-[#F8F6F0] transition hover:border-[#C5A46D] hover:bg-[#F8F6F0]/10 focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
            >
              <Bookmark className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
              <span>My Reading List ({readingListCount})</span>
            </button>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#C5A46D] uppercase">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'explore', label: 'Explore Books' },
                { id: 'reading-list', label: 'My Reading List' },
                { id: 'discovery', label: 'Find Your Next Favourite' },
                { id: 'about', label: 'About BookNest' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#EFECE3]/80 transition hover:text-[#C5A46D] focus:outline-none focus:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Genres */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#C5A46D] uppercase">
              Explore Genres
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {exploreGenres.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => onSelectGenre(genre)}
                  className="rounded-full border border-[#EFECE3]/15 bg-[#F8F6F0]/5 px-3 py-1 text-xs font-medium text-[#EFECE3]/85 transition hover:border-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#17233A] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#EFECE3]/12 pt-8 text-xs text-[#EFECE3]/65 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} BookNest · Team Rolex (Rahul Lal). All
            rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 font-medium text-[#EFECE3]/85">
            <Heart className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
            <span>Made for people who love stories.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
