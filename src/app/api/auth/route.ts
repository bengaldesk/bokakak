import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { compare, hash } from 'bcryptjs';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, penName, email, password, bio } = body;

    if (action === 'register') {
      const existing = await db.author.findFirst({
        where: { OR: [{ email }, { penName }] },
      });
      if (existing) {
        return NextResponse.json(
          { error: 'এই ইমেইল বা ছদ্মনাম আগে থেকেই ব্যবহৃত হচ্ছে' },
          { status: 400 }
        );
      }
      const hashedPassword = await hash(password, 10);
      const author = await db.author.create({
        data: { penName, email, password: hashedPassword, bio: bio || null },
      });
      return NextResponse.json({
        id: author.id,
        penName: author.penName,
        email: author.email,
        bio: author.bio,
      });
    }

    if (action === 'login') {
      const author = await db.author.findUnique({ where: { email } });
      if (!author) {
        return NextResponse.json({ error: 'ইমেইল বা পাসওয়ার্ড ভুল' }, { status: 401 });
      }
      const valid = await compare(password, author.password);
      if (!valid) {
        return NextResponse.json({ error: 'ইমেইল বা পাসওয়ার্ড ভুল' }, { status: 401 });
      }
      return NextResponse.json({
        id: author.id,
        penName: author.penName,
        email: author.email,
        bio: author.bio,
      });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: 'Auth failed' }, { status: 500 });
  }
}
