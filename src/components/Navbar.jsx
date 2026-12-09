import { useState, useEffect, useRef } from 'react';
import { BookOpen, Search, Bookmark, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'explore', label: 'Explore' },
  { id: 'genres', label: 'Genres' },
  { id: 'reading-list', label: 'My Reading List' },
];

export default function Navbar({
  activeSection,
  onNavigate,
  readingListCount,
  searchQuery,
  onSearchChange,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const desktopSearchInputRef = useRef(null);
  const mobileSearchInputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    if (window.innerWidth >= 1024) {
      desktopSearchInputRef.current?.focus();
    } else {
      mobileSearchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (sectionId) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onNavigate('explore');
  };

  return (
    <header
      className={`sticky top-0 z-40 isolate border-b transition-colors duration-300 ${
        scrolled
          ? 'border-[#17233A]/12 bg-[#F8F6F0]/95 shadow-sm shadow-[#17233A]/5 backdrop-blur-md'
          : 'border-[#17233A]/8 bg-[#F8F6F0]/95 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group flex items-center gap-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#17233A] text-[#C5A46D] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-editorial text-xl font-bold leading-none tracking-tight text-[#17233A]">
              BookNest
            </span>
            <span className="hidden text-[10px] font-medium tracking-[0.14em] text-[#284B3F] uppercase sm:block">
              Digital Library
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#C5A46D] ${
                  isActive
                    ? 'text-[#17233A]'
                    : 'text-[#292929]/75 hover:bg-[#EFECE3]/70 hover:text-[#17233A]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#C5A46D]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Quick Search + Reading List Counter + Mobile Menu Button */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Expandable Search: inline on lg+ desktop, toggle button below lg */}
          <div className="relative flex items-center">
            {searchOpen ? (
              <>
                <form
                  onSubmit={handleSearchSubmit}
                  className="hidden items-center rounded-full border border-[#17233A]/15 bg-white py-1 pr-1.5 pl-3 shadow-xs lg:flex"
                >
                  <Search className="mr-2 h-4 w-4 text-[#17233A]/55" aria-hidden="true" />
                  <input
                    ref={desktopSearchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Title, author, genre..."
                    aria-label="Quick search books"
                    className="w-44 bg-transparent text-sm text-[#292929] placeholder:text-[#292929]/45 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="rounded-full p-1 text-[#292929]/60 transition hover:bg-[#EFECE3] hover:text-[#17233A]"
                    aria-label="Close quick search"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </form>

                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-expanded={true}
                  aria-controls="mobile-search-bar"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A46D] bg-[#17233A] text-[#F8F6F0] transition hover:bg-[#284B3F] focus:outline-none focus:ring-2 focus:ring-[#C5A46D] lg:hidden"
                  aria-label="Close quick book search"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                aria-expanded={false}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#17233A]/12 bg-white/80 text-[#17233A] transition hover:border-[#C5A46D] hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
                aria-label="Open quick book search"
                title="Search books"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Reading List Counter Pill */}
          <button
            type="button"
            onClick={() => handleLinkClick('reading-list')}
            className="flex items-center gap-2 rounded-full border border-[#17233A]/15 bg-[#17233A] px-3.5 py-1.5 text-sm font-medium text-[#F8F6F0] shadow-xs transition hover:bg-[#284B3F] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
            aria-label={`Go to My Reading List (${readingListCount} saved)`}
          >
            <Bookmark className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
            <span className="hidden sm:inline">List</span>
            <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#C5A46D] px-1.5 py-0.5 text-xs font-bold leading-none text-[#17233A]">
              {readingListCount}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#17233A]/12 bg-white text-[#17233A] transition hover:bg-[#EFECE3] focus:outline-none focus:ring-2 focus:ring-[#C5A46D] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Full-Width Quick Search Bar (below main navbar row) */}
      <div
        id="mobile-search-bar"
        aria-hidden={!searchOpen}
        className={`border-t border-[#17233A]/10 bg-[#F8F6F0] transition-all duration-200 ease-in-out lg:hidden ${
          searchOpen
            ? 'max-h-24 opacity-100 visible py-2.5'
            : 'pointer-events-none max-h-0 overflow-hidden border-t-0 opacity-0 invisible py-0'
        }`}
      >
        <form
          onSubmit={handleSearchSubmit}
          className="mx-auto flex max-w-7xl items-center gap-2 px-4 sm:px-6"
        >
          <div className="flex flex-1 items-center rounded-full border border-[#17233A]/15 bg-white px-3.5 py-2 shadow-xs focus-within:border-[#C5A46D] focus-within:ring-2 focus-within:ring-[#C5A46D]/30">
            <Search className="mr-2 h-4 w-4 shrink-0 text-[#17233A]/55" aria-hidden="true" />
            <input
              ref={mobileSearchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by title, author, or genre..."
              aria-label="Quick search books"
              tabIndex={searchOpen ? 0 : -1}
              className="w-full min-w-0 bg-transparent text-sm text-[#292929] placeholder:text-[#292929]/45 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="ml-1 rounded-full p-1 text-[#292929]/60 transition hover:bg-[#EFECE3] hover:text-[#17233A]"
                aria-label="Clear quick search"
                tabIndex={searchOpen ? 0 : -1}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            tabIndex={searchOpen ? 0 : -1}
            className="shrink-0 rounded-full border border-[#17233A]/12 bg-white px-3 py-2 text-xs font-semibold text-[#17233A] transition hover:bg-[#EFECE3] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
          >
            Done
          </button>
        </form>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`absolute inset-x-0 top-full z-40 overflow-hidden border-b border-[#17233A]/12 bg-[#F8F6F0] shadow-lg shadow-[#17233A]/10 transition-all duration-300 ease-in-out md:hidden ${
          mobileMenuOpen
            ? 'max-h-96 opacity-100 visible'
            : 'pointer-events-none max-h-0 border-b-0 opacity-0 invisible'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 py-3">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#17233A] text-[#F8F6F0]'
                    : 'text-[#292929] hover:bg-[#EFECE3]'
                }`}
              >
                <span>{link.label}</span>
                {link.id === 'reading-list' && (
                  <span className="rounded-full bg-[#C5A46D] px-2 py-0.5 text-xs font-bold text-[#17233A]">
                    {readingListCount}
                  </span>
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
