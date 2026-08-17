'use client';

import { useStore } from '@/store/use-store';

interface PostCardProps {
  post: {
    id: string;
    title: string;
    summary: string;
    createdAt: string;
    category: { name: string; slug: string };
    author: { penName: string };
    featured?: boolean;
  };
  isLarge?: boolean;
}

export default function PostCard({ post, isLarge = false }: PostCardProps) {
  const { goArticle } = useStore();

  const formattedDate = new Date(post.createdAt).toLocaleDateString('bn-BD', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <button
      onClick={() => goArticle(post.id)}
      className={`
        flex flex-col gap-3 border border-bokakak-border p-4 text-left
        hover:bg-bokakak-border-light transition-colors duration-200
        ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}
      `}
    >
      <span className="font-label text-xs border border-bokakak-rust text-bokakak-rust px-2 py-0.5 self-start">
        {post.category.name}
      </span>

      <h3
        className={`
          font-display font-bold text-bokakak-ink line-clamp-2
          ${isLarge ? 'text-2xl' : 'text-lg'}
        `}
      >
        {post.title}
      </h3>

      <p className="font-body text-sm text-bokakak-muted line-clamp-2">
        {post.summary}
      </p>

      <div className="mt-auto flex items-center gap-3 font-label text-xs text-bokakak-muted">
        <span>{post.author.penName}</span>
        <span>·</span>
        <span>{formattedDate}</span>
      </div>
    </button>
  );
}
