'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/store/use-store';
import PostCard from './PostCard';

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

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function CategoryView() {
  const { selectedCategory, goHome } = useStore();
  const [posts, setPosts] = useState<Post[]>([]);
  const [categoryName, setCategoryName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedCategory) {
      goHome();
      return;
    }
    let cancelled = false;
    Promise.all([
      fetch(`/api/posts?category=${selectedCategory}`).then((r) => r.json()),
      fetch('/api/categories').then((r) => r.json()),
    ])
      .then(([postsData, catsData]) => {
        if (cancelled) return;
        setPosts(postsData.posts || []);
        const cat = (catsData || []).find((c: Category) => c.slug === selectedCategory);
        if (cat) setCategoryName(cat.name);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [selectedCategory, goHome]);

  const firstFeatured = posts.find((p) => p.featured);
  const restPosts = posts.filter((p) => p !== firstFeatured);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-6xl px-4 pt-8 pb-16"
    >
      <h1 className="font-display font-black text-3xl text-bokakak-ink mb-8">
        বিভাগ: {categoryName}
      </h1>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="border border-bokakak-border p-4 animate-pulse">
              <div className="h-4 w-16 bg-bokakak-border mb-3" />
              <div className="h-6 w-3/4 bg-bokakak-border mb-2" />
              <div className="h-4 w-full bg-bokakak-border mb-1" />
              <div className="h-4 w-2/3 bg-bokakak-border" />
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <p className="font-body text-bokakak-muted">
          এই বিভাগে কোনো লেখা পাওয়া যায়নি। শীঘ্রই নতুন লেখা আসছে।
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px">
          {firstFeatured && <PostCard post={firstFeatured} isLarge />}
          {restPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </motion.div>
  );
}
