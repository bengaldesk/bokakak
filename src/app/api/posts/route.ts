import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const categorySlug = searchParams.get('category');
    const postId = searchParams.get('id');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    // Single post
    if (postId) {
      const post = await db.post.findUnique({
        where: { id: postId },
        include: { category: true, author: { select: { id: true, penName: true, bio: true } } },
      });
      if (!post) return NextResponse.json({ error: 'Post not found' }, { status: 404 });
      return NextResponse.json(post);
    }

    // Posts with optional category filter
    const where = {
      published: true,
      ...(categorySlug ? { category: { slug: categorySlug } } : {}),
    };

    const [posts, total] = await Promise.all([
      db.post.findMany({
        where,
        include: {
          category: true,
          author: { select: { id: true, penName: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.post.count({ where }),
    ]);

    return NextResponse.json({ posts, total, page, limit });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}
