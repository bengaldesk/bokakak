import { create } from 'zustand';

export type ViewType =
  | 'home'
  | 'category'
  | 'article'
  | 'about'
  | 'contact'
  | 'login'
  | 'register';

interface AppState {
  view: ViewType;
  selectedCategory: string | null;
  selectedPostId: string | null;
  mobileMenuOpen: boolean;
  setView: (view: ViewType) => void;
  goHome: () => void;
  goCategory: (slug: string) => void;
  goArticle: (id: string) => void;
  goAbout: () => void;
  goContact: () => void;
  goLogin: () => void;
  goRegister: () => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
}

export const useStore = create<AppState>((set) => ({
  view: 'home',
  selectedCategory: null,
  selectedPostId: null,
  mobileMenuOpen: false,
  setView: (view) => set({ view, mobileMenuOpen: false }),
  goHome: () => set({ view: 'home', selectedCategory: null, selectedPostId: null, mobileMenuOpen: false }),
  goCategory: (slug) => set({ view: 'category', selectedCategory: slug, selectedPostId: null, mobileMenuOpen: false }),
  goArticle: (id) => set({ view: 'article', selectedPostId: id, mobileMenuOpen: false }),
  goAbout: () => set({ view: 'about', selectedPostId: null, mobileMenuOpen: false }),
  goContact: () => set({ view: 'contact', selectedPostId: null, mobileMenuOpen: false }),
  goLogin: () => set({ view: 'login', selectedPostId: null, mobileMenuOpen: false }),
  goRegister: () => set({ view: 'register', selectedPostId: null, mobileMenuOpen: false }),
  toggleMobileMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
}));
