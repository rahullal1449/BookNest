import { useState, useEffect, useCallback, useRef } from 'react';

const STORAGE_KEY = 'booknest_reading_list';

export const READING_STATUSES = [
  'Want to Read',
  'Currently Reading',
  'Completed',
];

function loadInitialReadingList() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.bookId === 'string' &&
        READING_STATUSES.includes(item.status)
    );
  } catch {
    return [];
  }
}

export function useReadingList() {
  const [readingList, setReadingList] = useState(loadInitialReadingList);
  const readingListRef = useRef(readingList);

  useEffect(() => {
    readingListRef.current = readingList;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [readingList]);

  const isSaved = useCallback(
    (bookId) => readingList.some((item) => item.bookId === bookId),
    [readingList]
  );

  const getStatus = useCallback(
    (bookId) => readingList.find((item) => item.bookId === bookId)?.status ?? null,
    [readingList]
  );

  const addBook = useCallback((bookId, initialStatus = 'Want to Read') => {
    if (typeof bookId !== 'string' || !bookId) return false;
    const current = readingListRef.current;
    if (current.some((item) => item.bookId === bookId)) {
      return false;
    }

    const validStatus = READING_STATUSES.includes(initialStatus)
      ? initialStatus
      : 'Want to Read';
    const newEntry = {
      bookId,
      status: validStatus,
      addedAt: new Date().toISOString(),
    };

    readingListRef.current = [newEntry, ...current];
    setReadingList((prev) => {
      if (prev.some((item) => item.bookId === bookId)) {
        return prev;
      }
      return [newEntry, ...prev];
    });
    return true;
  }, []);

  const removeBook = useCallback((bookId) => {
    if (typeof bookId !== 'string' || !bookId) return false;
    const current = readingListRef.current;
    if (!current.some((item) => item.bookId === bookId)) {
      return false;
    }

    readingListRef.current = current.filter((item) => item.bookId !== bookId);
    setReadingList((prev) => {
      if (!prev.some((item) => item.bookId === bookId)) {
        return prev;
      }
      return prev.filter((item) => item.bookId !== bookId);
    });
    return true;
  }, []);

  const updateStatus = useCallback((bookId, status) => {
    if (typeof bookId !== 'string' || !READING_STATUSES.includes(status)) {
      return false;
    }
    const current = readingListRef.current;
    const existing = current.find((item) => item.bookId === bookId);
    if (!existing || existing.status === status) {
      return false;
    }

    readingListRef.current = current.map((item) =>
      item.bookId === bookId ? { ...item, status } : item
    );
    setReadingList((prev) => {
      const target = prev.find((item) => item.bookId === bookId);
      if (!target || target.status === status) {
        return prev;
      }
      return prev.map((item) =>
        item.bookId === bookId ? { ...item, status } : item
      );
    });
    return true;
  }, []);

  return {
    readingList,
    totalSaved: readingList.length,
    isSaved,
    getStatus,
    addBook,
    removeBook,
    updateStatus,
  };
}
