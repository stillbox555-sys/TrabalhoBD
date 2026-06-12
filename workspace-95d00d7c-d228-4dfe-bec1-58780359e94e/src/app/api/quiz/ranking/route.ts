import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const ranking = await db.quizAttempt.findMany({
      orderBy: [
        { score: 'desc' },
        { timeSpent: 'asc' },
      ],
      take: 50,
      include: {
        user: {
          select: { name: true, email: true },
        },
      },
    });

    const formatted = ranking.map((r, index) => ({
      position: index + 1,
      userName: r.user.name,
      userEmail: r.user.email,
      score: r.score,
      totalQuestions: r.totalQuestions,
      percentage: r.percentage,
      timeSpent: r.timeSpent,
      date: r.createdAt,
    }));

    return NextResponse.json({ ranking: formatted });
  } catch (error) {
    console.error('Ranking error:', error);
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 });
  }
}
