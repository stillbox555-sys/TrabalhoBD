import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const userData = req.cookies.get('user-data')?.value;
    if (!userData) {
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
    }

    const parsed = JSON.parse(userData);
    const user = await db.user.findUnique({
      where: { id: parsed.id },
      select: { id: true, email: true, name: true, role: true, createdAt: true },
    });

    if (!user) {
      return NextResponse.json({ error: 'Usuário não encontrado' }, { status: 404 });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Me error:', error);
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 });
  }
}
