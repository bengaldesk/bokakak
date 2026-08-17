'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import CageDivider from './CageDivider';
import PostCard from './PostCard';

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface Post {
  id: string;
  title: string;
  summary: string;
  content: string;
  createdAt: string;
  category: { name: string; slug: string };
  author: { penName: string };
  featured: boolean;
}

export default function HomeView() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const postsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch('/api/posts?limit=100').then((r) => r.json()),
      fetch('/api/categories').then((r) => r.json()),
    ])
      .then(([postsData, catsData]) => {
        if (cancelled) return;
        setPosts(postsData.posts || []);
        setCategories(catsData || []);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const filteredPosts = activeCategory
    ? posts.filter((p) => p.category.slug === activeCategory)
    : posts;

  const firstFeatured = filteredPosts.find((p) => p.featured);
  const restPosts = filteredPosts.filter((p) => p !== firstFeatured);

  function scrollToPosts() {
    postsRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-8 md:pt-20 md:pb-12">
        <h1 className="font-display font-black text-4xl md:text-5xl text-bokakak-ink mb-3">
          বোকাকাক
        </h1>
        <p className="font-body text-bokakak-muted text-base md:text-lg mb-6 max-w-lg">
          খাঁচার শিক থেকে বেরিয়ে, সত্য বলে কাক
        </p>
        <button
          onClick={scrollToPosts}
          className="font-label text-xs border border-bokakak-ink text-bokakak-ink bg-transparent px-4 py-2 hover:bg-bokakak-rust hover:text-white hover:border-bokakak-rust transition-colors"
        >
          সর্বশেষ লেখা
        </button>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <CageDivider />
      </div>

      {/* Posts Section */}
      <section ref={postsRef} className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveCategory(null)}
            className={`
              font-label text-sm px-3 py-1 transition-colors
              ${!activeCategory
                ? 'bg-bokakak-ink text-bokakak-cream'
                : 'bg-transparent text-bokakak-muted hover:text-bokakak-ink border border-bokakak-border'
              }
            `}
          >
            সব
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.slug)}
              className={`
                font-label text-sm px-3 py-1 transition-colors
                ${activeCategory === cat.slug
                  ? 'bg-bokakak-ink text-bokakak-cream'
                  : 'bg-transparent text-bokakak-muted hover:text-bokakak-ink border border-bokakak-border'
                }
              `}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="border border-bokakak-border p-4 animate-pulse">
                <div className="h-4 w-16 bg-bokakak-border mb-3" />
                <div className="h-6 w-3/4 bg-bokakak-border mb-2" />
                <div className="h-4 w-full bg-bokakak-border mb-1" />
                <div className="h-4 w-2/3 bg-bokakak-border" />
              </div>
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <p className="font-body text-bokakak-muted">কোনো লেখা পাওয়া যায়নি।</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px">
            {firstFeatured && <PostCard post={firstFeatured} isLarge />}
            {restPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
}
