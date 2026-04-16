'use client';

import { useState, useRef } from 'react';
import type { BrandDNA } from '@/lib/claude';

interface SitePreviewProps {
  html: string;
  dna: BrandDNA;
  originalUrl: string;
  isStreaming: boolean;
  onRegenerate: () => void;
  onReset: () => void;
}

export default function SitePreview({
  html,
  dna,
  originalUrl,
  isStreaming,
  onRegenerate,
  onReset,
}: SitePreviewProps) {
  const [view, setView] = useState<'generated' | 'original'>('generated');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const filename = `${dna.businessName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-modern.html`;

  function handleDownload() {
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="w-full max-w-6xl mx-auto space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
          <button
            onClick={() => setView('generated')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
              view === 'generated'
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            ✨ Generated Site
          </button>
          <button
            onClick={() => setView('original')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
              view === 'original'
                ? 'bg-white/10 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Original
          </button>
        </div>

        <div className="flex items-center gap-2">
          {!isStreaming && html && (
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 text-green-400 text-sm font-medium transition-all duration-200 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download HTML
            </button>
          )}
          <button
            onClick={onRegenerate}
            disabled={isStreaming}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white text-sm font-medium transition-all duration-200 disabled:opacity-40 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Regenerate
          </button>
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white text-sm font-medium transition-all duration-200 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            New Site
          </button>
        </div>
      </div>

      {/* Streaming status */}
      {isStreaming && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <span className="text-purple-300 text-sm">Claude is writing your new website...</span>
          <span className="ml-auto text-purple-400/60 text-xs">{html.length.toLocaleString()} chars</span>
        </div>
      )}

      {/* iframe preview */}
      <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white shadow-2xl shadow-black/50" style={{ height: '70vh' }}>
        {/* Browser chrome mockup */}
        <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 border-b border-gray-200">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 mx-4 px-3 py-1 rounded-md bg-white border border-gray-200 text-xs text-gray-500 truncate">
            {view === 'generated' ? `✨ ${dna.businessName} — Modern Redesign` : originalUrl}
          </div>
        </div>

        {view === 'generated' ? (
          <iframe
            ref={iframeRef}
            srcDoc={html || '<html><body style="background:#111;display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#666;font-size:14px;">Generating your website...</body></html>'}
            className="w-full border-0"
            style={{ height: 'calc(70vh - 40px)' }}
            sandbox="allow-scripts allow-same-origin"
            title="Generated website preview"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full bg-gray-50 gap-4 p-8">
            <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
            <p className="text-gray-500 text-sm text-center max-w-xs">
              Most websites block embedding in iframes due to security policies.
            </p>
            <a
              href={originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 text-sm font-medium transition-colors"
            >
              Open original site in new tab
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        )}
      </div>

      {/* Stats bar */}
      {!isStreaming && html && (
        <div className="flex items-center justify-center gap-6 text-xs text-gray-500">
          <span>{(html.length / 1024).toFixed(1)} KB generated</span>
          <span>·</span>
          <span>Self-contained HTML</span>
          <span>·</span>
          <span>No dependencies</span>
          <span>·</span>
          <span>Responsive design</span>
        </div>
      )}
    </div>
  );
}
