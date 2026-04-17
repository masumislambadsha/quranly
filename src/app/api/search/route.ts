import { NextResponse } from 'next/server';
import { searchAyahs } from '@/lib/quran';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json([]);
  }

  const results = await searchAyahs(query);
  return NextResponse.json(results);
}
