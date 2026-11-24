import { NextRequest, NextResponse } from 'next/server';
import { getGeminiClient, UNUL_ASSISTANT_SYSTEM_INSTRUCTION } from '@/lib/gemini';
import { getCachedChatResponse, setCachedChatResponse } from '@/lib/cf-kv';

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

const ALLOWED_MODELS = new Set(['gemini-4-hydrogen', 'gemini-3.1-flash-lite']);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const history: ChatTurn[] = Array.isArray(body?.history) ? body.history : [];
    const message: string = typeof body?.message === 'string' ? body.message.trim() : '';
    const requestedModel: string =
      typeof body?.model === 'string' && ALLOWED_MODELS.has(body.model)
        ? body.model
        : 'gemini-4-hydrogen';
    const useSearchGrounding = Boolean(body?.useSearchGrounding);
    const bypassCache = Boolean(body?.bypassCache);

    if (!message) {
      return NextResponse.json(
        { error: 'Pesan tidak boleh kosong.' },
        { status: 400 }
      );
    }

    // Search grounding requires gemini-4-hydrogen
    const effectiveModel = useSearchGrounding ? 'gemini-4-hydrogen' : requestedModel;

    const cleanHistory = history
      .filter(
        (turn) =>
          turn &&
          (turn.role === 'user' || turn.role === 'model') &&
          typeof turn.text === 'string' &&
          turn.text.trim().length > 0
      )
      .slice(-16);

    const cacheInput = {
      model: effectiveModel,
      useSearchGrounding,
      message,
      history: cleanHistory,
    };

    if (!bypassCache) {
      const { hit, backend } = await getCachedChatResponse(cacheInput);
      if (hit) {
        return NextResponse.json({
          text: hit.text,
          model: hit.model,
          grounded: hit.grounded,
          sources: hit.sources,
          cached: true,
          cachedAt: hit.cachedAt,
          cacheBackend: backend,
        });
      }
    }

    const ai = getGeminiClient();

    const contents = [
      ...cleanHistory.map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      })),
      {
        role: 'user' as const,
        parts: [{ text: message }],
      },
    ];

    const config: Record<string, unknown> = {
      systemInstruction: UNUL_ASSISTANT_SYSTEM_INSTRUCTION,
    };

    if (useSearchGrounding) {
      config.tools = [{ googleSearch: {} }];
    }

    const response = await ai.models.generateContent({
      model: effectiveModel,
      contents,
      config,
    });

    const text = response.text ?? '';
    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources = rawChunks
      .map((chunk: { web?: { uri?: string; title?: string } }) =>
        chunk.web?.uri
          ? {
              uri: chunk.web.uri,
              title: chunk.web.title || chunk.web.uri,
            }
          : null
      )
      .filter((item: { uri: string; title: string } | null): item is { uri: string; title: string } => item !== null);

    if (text.trim().length > 0 && !bypassCache) {
      await setCachedChatResponse(cacheInput, {
        text,
        model: effectiveModel,
        grounded: useSearchGrounding,
        sources,
      });
    }

    return NextResponse.json({
      text,
      model: effectiveModel,
      grounded: useSearchGrounding,
      sources,
      cached: false,
    });
  } catch (err: unknown) {
    const rawMsg = err instanceof Error ? err.message : 'Terjadi kesalahan saat memanggil Gemini API.';
    let status = 500;
    let userMessage = rawMsg;

    if (rawMsg.includes('API_KEY_INVALID') || rawMsg.includes('PERMISSION_DENIED') || rawMsg.includes('403')) {
      status = 403;
      userMessage =
        'API key tidak valid atau tidak memiliki izin. Silakan periksa API key di panel Settings > Secrets.';
    } else if (rawMsg.includes('RESOURCE_EXHAUSTED') || rawMsg.includes('429')) {
      status = 429;
      userMessage =
        'Kuota API tercapai. Anda dapat memilih API key dengan penagihan aktif di panel Settings > Secrets untuk kuota lebih tinggi.';
    }

    return NextResponse.json({ error: userMessage }, { status });
  }
}
