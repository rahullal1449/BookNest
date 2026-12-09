import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { BOOKS, GENRES, INTERESTS } from '../data/books';
import { useReadingList } from '../hooks/useReadingList';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import FeaturedBooks from '../components/FeaturedBooks';
import BookGrid from '../components/BookGrid';
import BookDetails from '../components/BookDetails';
import ReadingList from '../components/ReadingList';
import SmartDiscovery from '../components/SmartDiscovery';
import About from '../components/About';
import Footer from '../components/Footer';
import ToastContainer from '../components/Toast';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortBy, setSortBy] = useState('title-asc');
  const [selectedBook, setSelectedBook] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  const [toasts, setToasts] = useState([]);

  const searchInputRef = useRef(null);
  const manualNavTimeoutRef = useRef(null);
  const isManualScrollingRef = useRef(false);

  const {
    readingList,
    totalSaved,
    isSaved,
    getStatus,
    addBook,
    removeBook,
    updateStatus,
  } = useReadingList();

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, variant = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, variant }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  // Scroll spy to highlight current section in Navbar using section boundaries
  useEffect(() => {
    let rafId = null;

    const getActiveSectionFromScroll = () => {
      if (isManualScrollingRef.current) return;

      const activationLine = 220;
      const exploreEl = document.getElementById('explore');
      const genresEl = document.getElementById('genres');
      const readingListEl = document.getElementById('reading-list');
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      let nextSection = 'home';

      if (
        readingListEl &&
        (readingListEl.getBoundingClientRect().top <= activationLine ||
          (nearBottom &&
            readingListEl.getBoundingClientRect().top < window.innerHeight * 0.75))
      ) {
        nextSection = 'reading-list';
      } else if (
        genresEl &&
        genresEl.getBoundingClientRect().top <= activationLine &&
        genresEl.getBoundingClientRect().bottom > 84
      ) {
        nextSection = 'genres';
      } else if (exploreEl && exploreEl.getBoundingClientRect().top <= activationLine) {
        nextSection = 'explore';
      }

      setActiveSection((prev) => (prev === nextSection ? prev : nextSection));
    };

    const handleScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        getActiveSectionFromScroll();
      });
    };

    getActiveSectionFromScroll();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (manualNavTimeoutRef.current !== null) {
        window.clearTimeout(manualNavTimeoutRef.current);
      }
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    setActiveSection(sectionId);
    isManualScrollingRef.current = true;
    if (manualNavTimeoutRef.current !== null) {
      window.clearTimeout(manualNavTimeoutRef.current);
    }
    manualNavTimeoutRef.current = window.setTimeout(() => {
      isManualScrollingRef.current = false;
      manualNavTimeoutRef.current = null;
    }, 750);

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavbarSearchChange = useCallback(
    (value) => {
      setSearchQuery(value);
      if (value.trim() !== '') {
        const exploreEl = document.getElementById('explore');
        if (exploreEl) {
          const rect = exploreEl.getBoundingClientRect();
          if (rect.top > window.innerHeight || rect.bottom < 0) {
            exploreEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    },
    []
  );

  const handleGenreFromFooter = useCallback(
    (genre) => {
      setSelectedGenre(genre);
      scrollToSection('explore');
    },
    [scrollToSection]
  );

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedGenre('All');
    setSortBy('title-asc');
  }, []);

  const handleAddBook = useCallback(
    (book) => {
      const added = addBook(book.id, 'Want to Read');
      if (!added) {
        showToast(`"${book.title}" is already in your reading list.`, 'info');
        return;
      }
      showToast(`Added "${book.title}" to your reading list.`, 'success');
    },
    [addBook, showToast]
  );

  const handleRemoveBook = useCallback(
    (book) => {
      const removed = removeBook(book.id);
      if (!removed) {
        showToast(`"${book.title}" is not in your reading list.`, 'info');
        return;
      }
      showToast(`Removed "${book.title}" from your reading list.`, 'remove');
    },
    [removeBook, showToast]
  );

  const handleToggleSave = useCallback(
    (book) => {
      if (isSaved(book.id)) {
        handleRemoveBook(book);
      } else {
        handleAddBook(book);
      }
    },
    [isSaved, handleAddBook, handleRemoveBook]
  );

  const handleUpdateStatus = useCallback(
    (book, newStatus) => {
      const updated = updateStatus(book.id, newStatus);
      if (!updated) return;
      showToast(`Updated "${book.title}" to ${newStatus}.`, 'info');
    },
    [updateStatus, showToast]
  );

  const featuredBooks = useMemo(
    () => BOOKS.filter((book) => book.featured).slice(0, 6),
    []
  );

  const genreCounts = useMemo(() => {
    const counts = { All: BOOKS.length };
    GENRES.forEach((g) => {
      if (g !== 'All') counts[g] = 0;
    });
    BOOKS.forEach((book) => {
      counts[book.genre] = (counts[book.genre] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredAndSortedBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = BOOKS.filter((book) => {
      const matchesGenre =
        selectedGenre === 'All' || book.genre === selectedGenre;
      if (!matchesGenre) return false;

      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.genre.toLowerCase().includes(q)
      );
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'title-desc':
        sorted.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case 'newest':
        sorted.sort((a, b) => b.publicationYear - a.publicationYear);
        break;
      case 'highest-rated':
        sorted.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
        break;
      case 'title-asc':
      default:
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    return sorted;
  }, [searchQuery, selectedGenre, sortBy]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F6F0] text-[#292929]">
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        readingListCount={totalSaved}
        searchQuery={searchQuery}
        onSearchChange={handleNavbarSearchChange}
      />

      <main className="relative z-0 flex-1">
        <Hero
          heroBooks={featuredBooks}
          totalBooks={BOOKS.length}
          totalGenres={GENRES.length - 1}
          readingListCount={totalSaved}
          onExploreClick={() => scrollToSection('explore')}
          onReadingListClick={() => scrollToSection('reading-list')}
          onSelectBook={setSelectedBook}
        />

        <FeaturedBooks
          books={featuredBooks}
          isSaved={isSaved}
          getStatus={getStatus}
          onToggleSave={handleToggleSave}
          onViewDetails={setSelectedBook}
          onExploreAll={() => scrollToSection('explore')}
        />

        <BookGrid
          books={filteredAndSortedBooks}
          totalCatalogCount={BOOKS.length}
          genres={GENRES}
          genreCounts={genreCounts}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedGenre={selectedGenre}
          onSelectGenre={setSelectedGenre}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onClearFilters={handleClearFilters}
          isSaved={isSaved}
          getStatus={getStatus}
          onToggleSave={handleToggleSave}
          onViewDetails={setSelectedBook}
          searchInputRef={searchInputRef}
        />

        <ReadingList
          books={BOOKS}
          readingList={readingList}
          onUpdateStatus={handleUpdateStatus}
          onRemoveBook={handleRemoveBook}
          onViewDetails={setSelectedBook}
          onExploreBooks={() => scrollToSection('explore')}
        />

        <SmartDiscovery
          books={BOOKS}
          interests={INTERESTS}
          isSaved={isSaved}
          getStatus={getStatus}
          onToggleSave={handleToggleSave}
          onViewDetails={setSelectedBook}
        />

        <About />
      </main>

      <Footer
        genres={GENRES}
        readingListCount={totalSaved}
        onNavigate={scrollToSection}
        onSelectGenre={handleGenreFromFooter}
      />

      <BookDetails
        book={selectedBook}
        isSaved={selectedBook ? isSaved(selectedBook.id) : false}
        readingStatus={selectedBook ? getStatus(selectedBook.id) : null}
        onClose={() => setSelectedBook(null)}
        onAddBook={handleAddBook}
        onRemoveBook={handleRemoveBook}
        onUpdateStatus={handleUpdateStatus}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
