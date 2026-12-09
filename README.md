# BookNest

**Discover. Explore. Read. Organize.**

BookNest is an editorial-style digital library web application built with React, Vite, and Tailwind CSS. It helps readers explore a curated catalog of books, search and filter by genre, inspect detailed book synopses, and maintain a persistent personal reading list without requiring a backend or authentication.

---

## Features

- **Curated Editorial Design**: Warm Ivory (`#F8F6F0`), Soft Cream (`#EFECE3`), Deep Midnight Navy (`#17233A`), Forest Green (`#284B3F`), and Muted Gold (`#C5A46D`) palette paired with `Cormorant Garamond` serif headings and `Plus Jakarta Sans` UI typography.
- **Sticky Navigation & Quick Search**: Active-section scroll-spy (`Home`, `Explore`, `Genres`, `My Reading List`), expandable quick search (inline on desktop, dedicated full-width bar on mobile/tablet), live reading-list counter badge, and responsive mobile drawer.
- **Hero & Featured Showcase**: Clickable `Editorial Shelf` covers in the hero section and a `Handpicked for Curious Minds` featured collection.
- **Catalog Exploration (`27` Books across `11` Genres)**:
  - Real-time search by book title, author, or genre.
  - Genre filter pills with item counts (`Fiction`, `Science Fiction`, `Mystery`, `Thriller`, `Romance`, `Fantasy`, `Biography`, `History`, `Self-Help`, `Technology`, `Philosophy`).
  - Sorting by `Title: A–Z`, `Title: Z–A`, `Newest Publications`, and `Highest Rated`.
  - Active filter indicators, clear-filters action, and empty-search state.
- **Accessible Book Details Modal**: Displays cover artwork (with bespoke clothbound fallback covers), title, author, genre, publication year, language, sample rating (where available), synopsis, and reading-list controls—complete with keyboard focus trapping, focus restoration, `Escape`-to-close, and backdrop click support.
- **Persistent Reading List (`localStorage`)**: Add or remove books (with duplicate prevention), track status across `Want to Read`, `Currently Reading`, and `Completed`, filter by status tab, and receive toast confirmation feedback.
- **Rule-Based Guided Discovery**: `Find Your Next Favourite` matches books against selectable reading interests (`Adventure`, `Knowledge`, `Technology`, `Personal Growth`, `Mystery`, `Imagination`) using curated catalog metadata.

---

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **Vite 6** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`)
- **Lucide React** (`lucide-react`)
- **React Router v7** (`react-router-dom`)
- **Browser `localStorage`** for persistent reading-list storage

---

## Project Structure

```text
src/
├── components/
│   ├── About.jsx
│   ├── BookCard.jsx
│   ├── BookCover.jsx
│   ├── BookDetails.jsx
│   ├── BookGrid.jsx
│   ├── FeaturedBooks.jsx
│   ├── Footer.jsx
│   ├── GenreFilter.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── ReadingList.jsx
│   ├── SearchBar.jsx
│   ├── SmartDiscovery.jsx
│   └── Toast.jsx
├── data/
│   └── books.js
├── hooks/
│   └── useReadingList.js
├── pages/
│   └── Home.jsx
├── App.jsx
├── index.css
└── main.jsx
```

---

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview the production build**
   ```bash
   npm run preview
   ```

---

## Project Credits

- **Project**: BookNest
- **Challenge**: ISTE Prompt Engineering Challenge
- **Team**: Rolex
- **Participant**: Rahul Lal

*Made for people who love stories.*
