'use client';

import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useStore } from '@/store/use-store';

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function Header() {
  const { goHome, goAbout, goContact, goLogin, goCategory, mobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useStore();
  const [categories, setCategories] = useState<Category[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/api/categories')
      .then((r) => r.json())
      .then((data) => setCategories(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [dropdownOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-bokakak-border bg-bokakak-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Brand */}
        <button onClick={goHome} className="flex items-center gap-2 text-left">
            <img src="/logo.png" alt="বোকাকাক" width={40} height={40} className="rounded" />
            <span className="font-display font-black text-2xl text-bokakak-ink">বোকাকাক</span>
          </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <button onClick={goHome} className="font-body text-sm text-bokakak-ink hover:text-bokakak-rust transition-colors">
            হোম
          </button>

          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1 font-body text-sm text-bokakak-ink hover:text-bokakak-rust transition-colors"
            >
              বিভাগ
              <ChevronDown size={14} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {dropdownOpen && categories.length > 0 && (
              <div className="absolute left-0 top-full mt-1 w-40 border border-bokakak-border bg-bokakak-cream py-1 shadow-sm">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      goCategory(cat.slug);
                      setDropdownOpen(false);
                    }}
                    className="block w-full px-3 py-1.5 text-left font-body text-sm text-bokakak-ink hover:bg-bokakak-border-light transition-colors"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button onClick={goAbout} className="font-body text-sm text-bokakak-ink hover:text-bokakak-rust transition-colors">
            আমাদের কথা
          </button>
          <button onClick={goContact} className="font-body text-sm text-bokakak-ink hover:text-bokakak-rust transition-colors">
            যোগাযোগ
          </button>
        </nav>

        {/* Desktop Login Button */}
        <div className="hidden md:block">
          <button
            onClick={goLogin}
            className="font-label text-xs border border-bokakak-ink text-bokakak-ink px-3 py-1.5 hover:bg-bokakak-rust hover:text-white hover:border-bokakak-rust transition-colors"
          >
            লেখক লগইন
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={toggleMobileMenu} className="md:hidden text-bokakak-ink" aria-label="মেনু টগল করুন">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-0 z-50 flex flex-col bg-bokakak-cream md:hidden">
          <div className="flex items-center justify-between border-b border-bokakak-border px-4 py-3">
            <button onClick={goHome} className="flex items-center gap-2 text-left">
              <img src="/logo.png" alt="বোকাকাক" width={40} height={40} className="rounded" />
              <span className="font-display font-black text-2xl text-bokakak-ink">বোকাকাক</span>
            </button>
            <button onClick={closeMobileMenu} className="text-bokakak-ink" aria-label="মেনু বন্ধ করুন">
              <X size={24} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col px-4 py-6 gap-1">
            <button
              onClick={() => { goHome(); }}
              className="py-3 text-left font-body text-base text-bokakak-ink hover:text-bokakak-rust transition-colors border-b border-bokakak-border"
            >
              হোম
            </button>
            <div className="py-3 border-b border-bokakak-border">
              <p className="font-label text-xs text-bokakak-muted mb-2">বিভাগসমূহ</p>
              <div className="flex flex-col gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => { goCategory(cat.slug); }}
                    className="py-1.5 text-left font-body text-sm text-bokakak-ink hover:text-bokakak-rust transition-colors"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => { goAbout(); }}
              className="py-3 text-left font-body text-base text-bokakak-ink hover:text-bokakak-rust transition-colors border-b border-bokakak-border"
            >
              আমাদের কথা
            </button>
            <button
              onClick={() => { goContact(); }}
              className="py-3 text-left font-body text-base text-bokakak-ink hover:text-bokakak-rust transition-colors border-b border-bokakak-border"
            >
              যোগাযোগ
            </button>
            <div className="mt-4">
              <button
                onClick={() => { goLogin(); }}
                className="font-label text-xs border border-bokakak-ink text-bokakak-ink px-4 py-2 hover:bg-bokakak-rust hover:text-white hover:border-bokakak-rust transition-colors"
              >
                লেখক লগইন
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
