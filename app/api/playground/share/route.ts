import { NextRequest, NextResponse } from 'next/server';
import { loadPlaygroundShortlink, savePlaygroundShortlink } from '@/lib/cf-kv';

export async function GET(req: NextRequest) {
  const id = (req.nextUrl.searchParams.get('id') ?? '').trim();
  if (!id) {
    return NextResponse.json(
      { error: 'Parameter id shortlink diperlukan.' },
      { status: 400 }
    );
  }

  const { snippet, backend } = await loadPlaygroundShortlink(id);
  if (!snippet) {
    return NextResponse.json(
      { error: `Potongan kode dengan ID '${id}' tidak ditemukan atau sudah kedaluwarsa.` },
      { status: 404 }
    );
  }

  return NextResponse.json({
    snippet,
    backend,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const code = typeof body?.code === 'string' ? body.code : '';
    const title = typeof body?.title === 'string' ? body.title : '';

    const { snippet, backend } = await savePlaygroundShortlink({ code, title });

    return NextResponse.json({
      id: snippet.id,
      shortPath: `/p/${snippet.id}`,
      snippet,
      backend,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gagal membuat shortlink playground.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
