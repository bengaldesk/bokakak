'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '@/store/use-store';
import CageDivider from './CageDivider';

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

export default function ArticleView() {
  const { selectedPostId, goHome } = useStore();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedPostId) {
      goHome();
      return;
    }
    let cancelled = false;
    fetch(`/api/posts?id=${selectedPostId}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (data.error) {
          goHome();
          return;
        }
        setPost(data);
      })
      .catch(() => {
        if (!cancelled) goHome();
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [selectedPostId, goHome]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <div className="h-6 w-32 bg-bokakak-border mb-4 animate-pulse" />
        <div className="h-4 w-48 bg-bokakak-border mb-8 animate-pulse" />
        <div className="max-w-[700px]">
          <div className="h-8 w-3/4 bg-bokakak-border mb-4 animate-pulse" />
          <div className="h-4 w-full bg-bokakak-border mb-2 animate-pulse" />
          <div className="h-4 w-full bg-bokakak-border mb-2 animate-pulse" />
          <div className="h-4 w-2/3 bg-bokakak-border animate-pulse" />
        </div>
      </div>
    );
  }

  if (!post) return null;

  const formattedDate = new Date(post.createdAt).toLocaleDateString('bn-BD', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const paragraphs = post.content.split('\n\n').filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-6xl px-4 pt-8 pb-16"
    >
      {/* Back Button */}
      <button
        onClick={goHome}
        className="flex items-center gap-1 font-label text-sm text-bokakak-muted hover:text-bokakak-ink transition-colors mb-6"
      >
        <ArrowLeft size={16} />
        ফিরে যান
      </button>

      {/* Category Tag */}
      <span className="font-label text-xs border border-bokakak-rust text-bokakak-rust px-2 py-0.5 inline-block mb-4">
        {post.category.name}
      </span>

      {/* Title */}
      <h1 className="font-display font-black text-3xl md:text-4xl text-bokakak-ink mb-4 max-w-[700px]">
        {post.title}
      </h1>

      {/* Author & Date */}
      <div className="flex items-center gap-3 font-label text-sm text-bokakak-muted mb-8">
        <span>{post.author.penName}</span>
        <span>·</span>
        <span>{formattedDate}</span>
      </div>

      <div className="max-w-[700px] mb-8">
        <CageDivider />
      </div>

      {/* Content */}
      <div className="max-w-[700px]">
        {paragraphs.map((para, i) => (
          <p key={i} className="font-body text-base leading-relaxed text-bokakak-ink mb-4">
            {para}
          </p>
        ))}
      </div>
    </motion.div>
  );
}
