import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const userData = req.cookies.get('user-data')?.value;
    if (!userData) {
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
    }

    const parsed = JSON.parse(userData);
    const { score, totalQuestions, percentage, timeSpent, answers } = await req.json();

    const attempt = await db.quizAttempt.create({
      data: {
        userId: parsed.id,
        score,
        totalQuestions,
        percentage,
        timeSpent,
        answers: JSON.stringify(answers),
      },
    });

    return NextResponse.json({ attempt });
  } catch (error) {
    console.error('Quiz submit error:', error);
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 });
  }
}
