'use client';

import type { BrandDNA } from '@/lib/claude';

interface DNADisplayProps {
  dna: BrandDNA;
  originalUrl: string;
  onGenerate: () => void;
  generating: boolean;
}

function ColorSwatch({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-12 h-12 rounded-xl shadow-lg ring-1 ring-white/10"
        style={{ backgroundColor: color }}
        title={color}
      />
      <span className="text-xs text-gray-400 font-mono">{color}</span>
      <span className="text-xs text-gray-500">{label}</span>
    </div>
  );
}

export default function DNADisplay({ dna, originalUrl, onGenerate, generating }: DNADisplayProps) {
  const allColors = [
    { color: dna.primaryColor, label: 'Primary' },
    ...dna.secondaryColors.map((c, i) => ({ color: c, label: `Secondary ${i + 1}` })),
    { color: dna.accentColor, label: 'Accent' },
    { color: dna.backgroundColor, label: 'Background' },
    { color: dna.textColor, label: 'Text' },
  ].filter((c) => c.color && c.color.startsWith('#'));

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">{dna.businessName}</h2>
          <p className="text-gray-400 text-sm mt-1">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs">
              {dna.industry}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs ml-2">
              {dna.personality}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs ml-2">
              {dna.tone}
            </span>
          </p>
        </div>
        <a
          href={originalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-gray-500 hover:text-purple-400 transition-colors flex items-center gap-1"
        >
          View original
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>

      {/* Tagline */}
      {dna.tagline && (
        <div className="px-5 py-4 rounded-xl bg-white/3 border border-white/8">
          <p className="text-gray-300 italic text-sm">
            <span className="text-purple-400 text-xl leading-none mr-1">&ldquo;</span>
            {dna.tagline}
            <span className="text-purple-400 text-xl leading-none ml-1">&rdquo;</span>
          </p>
        </div>
      )}

      {/* Color Palette */}
      <div className="p-5 rounded-xl bg-white/3 border border-white/8">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Color Palette</h3>
        <div className="flex flex-wrap gap-6">
          {allColors.map((c) => (
            <ColorSwatch key={`${c.color}-${c.label}`} color={c.color} label={c.label} />
          ))}
        </div>
      </div>

      {/* Typography */}
      <div className="p-5 rounded-xl bg-white/3 border border-white/8">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Typography</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Heading Font</p>
            <p className="text-white font-semibold" style={{ fontFamily: dna.headingFont }}>
              {dna.headingFont}
            </p>
            <p className="text-2xl font-bold text-white mt-1" style={{ fontFamily: dna.headingFont }}>
              Aa Bb Cc
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Body Font</p>
            <p className="text-white font-semibold">{dna.bodyFont}</p>
            <p className="text-gray-400 text-sm mt-1" style={{ fontFamily: dna.bodyFont }}>
              The quick brown fox jumps over the lazy dog.
            </p>
          </div>
        </div>
      </div>

      {/* Services */}
      {dna.services && dna.services.length > 0 && (
        <div className="p-5 rounded-xl bg-white/3 border border-white/8">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Key Services</h3>
          <div className="flex flex-wrap gap-2">
            {dna.services.map((service) => (
              <span
                key={service}
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-sm"
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <button
        onClick={onGenerate}
        disabled={generating}
        className="w-full py-5 rounded-2xl font-bold text-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer
          bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 hover:from-purple-500 hover:via-blue-500 hover:to-cyan-500
          text-white shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50
          active:scale-[0.99]"
      >
        {generating ? (
          <span className="flex items-center justify-center gap-3">
            <svg className="animate-spin h-6 w-6" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Generating Modern Website...
          </span>
        ) : (
          '✨ Generate Modern Website'
        )}
      </button>
    </div>
  );
}
