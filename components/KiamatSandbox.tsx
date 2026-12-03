'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Play,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  FileText,
  MessageSquare,
  Share2,
  Check,
  Loader2,
  Link2,
} from 'lucide-react';
import { runUnulSnippet, UNUL_SANDBOX_SAMPLES } from '@/lib/unul-engine';
import { getClientBasePath, isClientAiEnabled, withBasePath } from '@/lib/deploy-config';
import { useDocsApp } from './ThemeProvider';

interface KiamatSandboxProps {
  compact?: boolean;
  shareId?: string;
}

export function KiamatSandbox({ compact = false, shareId }: KiamatSandboxProps) {
  const { openAssistant, sandboxCodeOverride, clearSandboxCodeOverride, navigate } = useDocsApp();
  const initialCustom = !compact && sandboxCodeOverride ? sandboxCodeOverride : null;

  const [selectedId, setSelectedId] = useState(
    () => initialCustom?.id ?? UNUL_SANDBOX_SAMPLES[1].id
  );
  const [customTitle, setCustomTitle] = useState<string | null>(
    () => initialCustom?.title ?? null
  );
  const [code, setCode] = useState(
    () => initialCustom?.code ?? UNUL_SANDBOX_SAMPLES[1].code
  );
  const [outputTab, setOutputTab] = useState<'terminal' | 'diary' | 'ram'>('terminal');

  // Cloudflare KV Shortlink state
  const [isSharing, setIsSharing] = useState(false);
  const [sharedShortUrl, setSharedShortUrl] = useState<string | null>(null);
  const [shareCopied, setShareCopied] = useState(false);
  const [shareError, setShareError] = useState<string | null>(null);
  const [loadedShareId, setLoadedShareId] = useState<string | null>(null);
  const [prevOverride, setPrevOverride] = useState(initialCustom);

  // Adjust state during render when sandboxCodeOverride changes (React 19 pattern without setState-in-effect)
  if (!compact && sandboxCodeOverride && sandboxCodeOverride !== prevOverride) {
    setPrevOverride(sandboxCodeOverride);
    setSelectedId(sandboxCodeOverride.id);
    setCustomTitle(sandboxCodeOverride.title);
    setCode(sandboxCodeOverride.code);
    setSharedShortUrl(null);
    setShareError(null);
    setOutputTab('terminal');
  }

  const cleanShareId = compact ? '' : (shareId ?? '').trim();
  const isLoadingShared = Boolean(cleanShareId) && loadedShareId !== cleanShareId;

  // Load shared snippet from Cloudflare KV when shareId is present (e.g., /p/abc123xyz)
  useEffect(() => {
    if (!cleanShareId) return;

    let cancelled = false;
    fetch(`/api/playground/share?id=${encodeURIComponent(cleanShareId)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok || !data?.snippet) {
          throw new Error(
            data?.error || `Shortlink '${cleanShareId}' tidak ditemukan di Cloudflare KV.`
          );
        }
        if (cancelled) return;
        setShareError(null);
        setSelectedId(`shared_${data.snippet.id}`);
        setCustomTitle(data.snippet.title || `Kode Bersama #${data.snippet.id}`);
        setCode(data.snippet.code);
        setOutputTab('terminal');
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setShareError(
          err instanceof Error ? err.message : 'Gagal memuat kode dari shortlink.'
        );
      })
      .finally(() => {
        if (!cancelled) setLoadedShareId(cleanShareId);
      });

    return () => {
      cancelled = true;
    };
  }, [cleanShareId]);

  const result = useMemo(() => runUnulSnippet(code, `${selectedId}.unul`), [code, selectedId]);

  const handleSelectSample = (id: string) => {
    const found = UNUL_SANDBOX_SAMPLES.find((s) => s.id === id);
    if (!found) return;
    setSelectedId(found.id);
    setCustomTitle(null);
    setSharedShortUrl(null);
    setShareError(null);
    clearSandboxCodeOverride();
    setCode(found.code);
    setOutputTab('terminal');
    if (shareId) {
      navigate('/playground');
    }
  };

  const handleReset = () => {
    setSharedShortUrl(null);
    setShareError(null);
    if (customTitle && sandboxCodeOverride) {
      setCode(sandboxCodeOverride.code);
      return;
    }
    const found = UNUL_SANDBOX_SAMPLES.find((s) => s.id === selectedId);
    if (found) setCode(found.code);
  };

  const activeSample = UNUL_SANDBOX_SAMPLES.find((s) => s.id === selectedId);

  const handleCreateShortlink = async () => {
    if (!code.trim() || isSharing) return;
    if (!isClientAiEnabled()) {
      setShareError(
        'Shortlink Cloudflare KV membutuhkan backend server aktif (tidak tersedia pada Mode Hosting Statis).'
      );
      return;
    }
    setIsSharing(true);
    setShareError(null);

    try {
      const titleToSave =
        customTitle ?? activeSample?.title ?? 'Potongan Kode Kiamat Lab';
      const res = await fetch('/api/playground/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          title: titleToSave,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.id) {
        setShareError(data?.error || 'Gagal membuat shortlink.');
        return;
      }

      const shortPath = withBasePath(`/p/${data.id}`, getClientBasePath());
      const fullUrl =
        typeof window !== 'undefined'
          ? `${window.location.origin}${shortPath}`
          : shortPath;

      setSharedShortUrl(fullUrl);
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(fullUrl).catch(() => { });
        setShareCopied(true);
        setTimeout(() => setShareCopied(false), 2500);
      }
    } catch {
      setShareError('Gagal menghubungi endpoint shortlink Cloudflare KV.');
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11151E]">
      {/* Sample Selector Strip */}
      <div className="border-b border-slate-200 bg-slate-50/90 px-4 py-3 dark:border-slate-800 dark:bg-[#151A24]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Pilih contoh kode UNUL">
            {customTitle && (
              <button
                type="button"
                role="tab"
                aria-selected={true}
                className="rounded-md bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 dark:bg-emerald-600"
              >
                {customTitle}
              </button>
            )}
            {UNUL_SANDBOX_SAMPLES.slice(0, compact ? 5 : UNUL_SANDBOX_SAMPLES.length).map((sample) => (
              <button
                key={sample.id}
                type="button"
                role="tab"
                aria-selected={sample.id === selectedId}
                onClick={() => handleSelectSample(sample.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${sample.id === selectedId
                  ? 'bg-slate-900 text-white dark:bg-emerald-600 dark:text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
              >
                {sample.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCreateShortlink}
              disabled={isSharing || !code.trim()}
              title="Simpan ke Cloudflare KV & salin tautan pendek (/p/...)"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-emerald-600/40 bg-emerald-50 px-2.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50 whitespace-nowrap dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
            >
              {isSharing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : shareCopied ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Share2 className="h-3.5 w-3.5" />
              )}
              <span>{shareCopied ? 'Tautan Tersalin!' : 'Bagikan Shortlink'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {isLoadingShared && (
          <div className="mt-2 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            <span>Memuat potongan kode bersama dari Cloudflare KV...</span>
          </div>
        )}

        {sharedShortUrl && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50/90 px-3 py-1.5 text-xs text-emerald-950 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200">
            <div className="flex items-center gap-1.5 truncate">
              <Link2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="font-medium">Shortlink KV Aktif:</span>
              <a
                href={sharedShortUrl}
                onClick={(e) => {
                  e.preventDefault();
                  try {
                    const u = new URL(sharedShortUrl);
                    navigate(u.pathname);
                  } catch {
                    navigate(sharedShortUrl);
                  }
                }}
                className="font-mono underline hover:text-emerald-700 dark:hover:text-emerald-300 truncate"
              >
                {sharedShortUrl}
              </a>
            </div>
            <button
              type="button"
              onClick={async () => {
                if (typeof navigator !== 'undefined' && navigator.clipboard) {
                  await navigator.clipboard.writeText(sharedShortUrl).catch(() => { });
                  setShareCopied(true);
                  setTimeout(() => setShareCopied(false), 2000);
                }
              }}
              className="rounded bg-emerald-700 px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600"
            >
              {shareCopied ? 'Disalin' : 'Salin URL'}
            </button>
          </div>
        )}

        {shareError && (
          <p className="mt-2 text-xs font-medium text-red-600 dark:text-red-400">
            {shareError}
          </p>
        )}

        {activeSample && !isLoadingShared && (
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            {activeSample.category === 'broken' ? 'Kasus Uji Galat' : 'Kasus Valid'} · {activeSample.summary}
          </p>
        )}
      </div>

      {/* Split Editor & Enki Diagnostic Output */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
        {/* Left: Code Editor */}
        <div className="flex flex-col bg-[#0F131A]">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2 text-xs text-slate-400">
            <span className="font-mono">{selectedId}.unul</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-emerald-400">
              <Play className="h-3 w-3" />
              Evaluasi Langsung
            </span>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            aria-label="Editor kode UNUL"
            className={`w-full flex-1 resize-none bg-transparent p-4 font-mono text-[13px] leading-relaxed text-slate-100 focus:outline-none ${compact ? 'min-h-[260px]' : 'min-h-[360px]'
              }`}
          />
        </div>

        {/* Right: Output / Kiamat Presisi / unul.diary */}
        <div className="flex flex-col bg-slate-50/40 dark:bg-[#0D1016]">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2 dark:border-slate-800">
            <div className="flex items-center gap-1" role="tablist" aria-label="Tampilan hasil eksekusi">
              <button
                type="button"
                role="tab"
                aria-selected={outputTab === 'terminal'}
                onClick={() => setOutputTab('terminal')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${outputTab === 'terminal'
                  ? 'bg-slate-200/80 text-slate-950 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
              >
                Keluaran Terminal
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={outputTab === 'diary'}
                onClick={() => setOutputTab('diary')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${outputTab === 'diary'
                  ? 'bg-slate-200/80 text-slate-950 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
              >
                unul.diary ({result.diagnostics.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={outputTab === 'ram'}
                onClick={() => setOutputTab('ram')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${outputTab === 'ram'
                  ? 'bg-slate-200/80 text-slate-950 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
              >
                RAM Enki ({Object.keys(result.variables).length})
              </button>
            </div>

            <div className="text-xs font-medium tabular-nums">
              {result.success ? (
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Sukses
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-red-700 dark:text-red-400">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Kiamat Terdeteksi
                </span>
              )}
            </div>
          </div>

          <div className="flex-1 p-4 font-mono text-[13px] leading-relaxed overflow-y-auto max-h-[360px]">
            {outputTab === 'terminal' && (
              <div className="space-y-4">
                {result.output.length > 0 && (
                  <div className="space-y-1 text-slate-800 dark:text-slate-200">
                    {result.output.map((line, i) => (
                      <div key={i} className="whitespace-pre-wrap">
                        {line}
                      </div>
                    ))}
                  </div>
                )}

                {result.diagnostics.map((diag, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-red-200 bg-red-50/80 p-3.5 text-xs text-red-950 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-100"
                  >
                    <div className="font-semibold text-red-800 dark:text-red-300">
                      [{diag.file}: Baris {diag.line}:{diag.column}] {diag.severity}: {diag.message}
                    </div>
                    <div className="mt-2.5 border-t border-red-200/80 pt-2.5 text-slate-800 whitespace-pre-wrap dark:border-red-900/50 dark:text-slate-200">
                      <span className="font-semibold text-amber-800 dark:text-amber-300">
                        PANDUAN CERDAS:
                      </span>
                      {'\n'}
                      {diag.hint}
                    </div>
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() =>
                          openAssistant(
                            `Saya mendapat error UNUL berikut:\n${diag.severity}: ${diag.message}\n\nKode saya:\n\`\`\`unul\n${code}\n\`\`\`\nBagaimana cara memperbaikinya?`
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-sans text-xs font-medium text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <MessageSquare className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Minta Penjelasan &amp; Perbaikan AI</span>
                      </button>
                    </div>
                  </div>
                ))}

                {result.success && result.output.length === 0 && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Program selesai tanpa keluaran stdout dan tanpa Kiamat.
                  </p>
                )}
              </div>
            )}

            {outputTab === 'diary' && (
              <div>
                {result.diagnostics.length === 0 ? (
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <FileText className="h-4 w-4" />
                    <span>unul.diary bersih — tidak ada catatan Kiamat untuk eksekusi ini.</span>
                  </div>
                ) : (
                  <pre className="whitespace-pre-wrap text-xs text-slate-700 dark:text-slate-300">
                    {result.diagnostics.map((d) => d.diaryEntry).join('\n\n')}
                  </pre>
                )}
              </div>
            )}

            {outputTab === 'ram' && (
              <div className="space-y-3 font-sans text-xs">
                <div className="text-slate-600 dark:text-slate-400">
                  Pragma aktif:{' '}
                  <span className="font-mono text-slate-900 dark:text-slate-100">
                    {result.pragmas.length > 0 ? result.pragmas.join(', ') : '(tidak ada)'}
                  </span>
                </div>
                {Object.keys(result.variables).length === 0 ? (
                  <p className="text-slate-500 dark:text-slate-400">
                    Belum ada kavling variabel yang dialokasikan di RAM Enki.
                  </p>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        <th className="py-1.5 pr-3 font-medium">Variabel</th>
                        <th className="py-1.5 pr-3 font-medium">Takdir</th>
                        <th className="py-1.5 pr-3 font-medium">Tipe C</th>
                        <th className="py-1.5 font-medium">Nilai</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 font-mono dark:divide-slate-800/70">
                      {Object.entries(result.variables).map(([name, info]) => (
                        <tr key={name}>
                          <td className="py-2 pr-3 font-semibold text-slate-900 dark:text-slate-100">{name}</td>
                          <td className="py-2 pr-3 text-slate-600 dark:text-slate-400">
                            {info.immutable ? 'takdir.hard' : 'takdir.soft'}
                          </td>
                          <td className="py-2 pr-3 text-emerald-700 dark:text-emerald-400">{info.type}</td>
                          <td className="py-2 text-slate-700 dark:text-slate-300">{info.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
