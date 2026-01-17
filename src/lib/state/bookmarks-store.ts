import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Bookmark {
  id: string;
  type: 'change' | 'topic' | 'section' | 'term';
  title: string;
  createdAt: number;
}

interface BookmarksState {
  bookmarks: Bookmark[];
  addBookmark: (bookmark: Omit<Bookmark, 'createdAt'>) => void;
  removeBookmark: (id: string, type: Bookmark['type']) => void;
  isBookmarked: (id: string, type: Bookmark['type']) => boolean;
  clearAllBookmarks: () => void;
}

export const useBookmarksStore = create<BookmarksState>()(
  persist(
    (set, get) => ({
      bookmarks: [],
      addBookmark: (bookmark) =>
        set((state) => ({
          bookmarks: [
            ...state.bookmarks,
            { ...bookmark, createdAt: Date.now() },
          ],
        })),
      removeBookmark: (id, type) =>
        set((state) => ({
          bookmarks: state.bookmarks.filter(
            (b) => !(b.id === id && b.type === type)
          ),
        })),
      isBookmarked: (id, type) =>
        get().bookmarks.some((b) => b.id === id && b.type === type),
      clearAllBookmarks: () => set({ bookmarks: [] }),
    }),
    {
      name: 'bookmarks-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
