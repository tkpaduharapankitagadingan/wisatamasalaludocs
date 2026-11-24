'use client';

import React, { useState } from 'react';
import { Check, Copy, FileCode2 } from 'lucide-react';
import type { DocCodeTab } from '@/lib/unul-docs-data';

interface CodeBlockTabsProps {
  tabs: DocCodeTab[];
}

export function CodeBlockTabs({ tabs }: CodeBlockTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const current = tabs[activeIndex] ?? tabs[0];
  if (!current) return null;

  const lines = current.code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#0F131A] text-slate-100 dark:border-slate-800">
      <div className="flex items-center justify-between gap-4 border-b border-slate-800 bg-[#141923] px-4 py-2.5">
        <div className="flex items-center gap-1 overflow-x-auto" role="tablist" aria-label="Pilihan berkas kode">
          {tabs.length > 1 ? (
            tabs.map((tab, idx) => (
              <button
                key={`${tab.label}-${idx}`}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  idx === activeIndex
                    ? 'bg-slate-800 text-emerald-400'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))
          ) : (
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <FileCode2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span className="font-mono">{current.filename || current.label}</span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Salin kode ${current.label}`}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-800/70 px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>Disalin</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-slate-400" />
              <span>Salin</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
        <pre className="m-0">
          <code>
            {lines.map((line, idx) => {
              const isComment = line.trim().startsWith('^^') || line.trim().startsWith('#');
              return (
                <div key={idx} className="table-row">
                  <span
                    aria-hidden="true"
                    className="table-cell select-none pr-4 text-right text-slate-600 tabular-nums"
                  >
                    {idx + 1}
                  </span>
                  <span
                    className={`table-cell whitespace-pre ${
                      isComment ? 'text-slate-400' : 'text-slate-100'
                    }`}
                  >
                    {line || ' '}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}
