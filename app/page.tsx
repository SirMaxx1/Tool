'use client';

import { useState, useCallback } from 'react';
import URLInput from '@/components/URLInput';
import StepIndicator, { AppStep } from '@/components/StepIndicator';
import DNADisplay from '@/components/DNADisplay';
import SitePreview from '@/components/SitePreview';
import type { BrandDNA } from '@/lib/claude';

export default function Home() {
  const [step, setStep] = useState<AppStep>('idle');
  const [dna, setDna] = useState<BrandDNA | null>(null);
  const [originalUrl, setOriginalUrl] = useState('');
  const [generatedHtml, setGeneratedHtml] = useState('');
  const [error, setError] = useState('');

  const handleAnalyze = useCallback(async (url: string) => {
    setError('');
    setStep('analyzing');
    setOriginalUrl(url);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || `Server error ${res.status}`);
      }

      setDna(data.dna);
      setStep('analyzed');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong';
      setError(message);
      setStep('idle');
    }
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!dna) return;
    setError('');
    setStep('generating');
    setGeneratedHtml('');

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dna }),
      });

      if (!res.ok) {
        throw new Error(`Generation failed: ${res.status}`);
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error('No response body');

      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setGeneratedHtml(accumulated);
      }

      setStep('done');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Generation failed';
      setError(message);
      setStep('analyzed');
    }
  }, [dna]);

  const handleRegenerate = useCallback(() => {
    handleGenerate();
  }, [handleGenerate]);

  const handleReset = useCallback(() => {
    setStep('idle');
    setDna(null);
    setOriginalUrl('');
    setGeneratedHtml('');
    setError('');
  }, []);

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Background gradient mesh */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-96 bg-cyan-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Powered by Claude AI
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Brand DNA
            </span>
            <br />
            <span className="text-white">Site Generator</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Paste any company website URL. We extract their brand DNA and regenerate it
            as a stunning modern site in seconds.
          </p>
        </div>

        {/* Step indicator */}
        <StepIndicator step={step} />

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3">
            <svg className="w-5 h-5 text-red-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-red-300 text-sm font-medium">Error</p>
              <p className="text-red-400/80 text-sm mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Main content based on step */}
        {(step === 'idle' || step === 'analyzing') && (
          <URLInput onSubmit={handleAnalyze} loading={step === 'analyzing'} />
        )}

        {step === 'analyzed' && dna && (
          <DNADisplay
            dna={dna}
            originalUrl={originalUrl}
            onGenerate={handleGenerate}
            generating={false}
          />
        )}

        {(step === 'generating' || step === 'done') && dna && (
          <>
            {step === 'generating' && !generatedHtml && (
              <div className="text-center py-12">
                <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/5 border border-white/10">
                  <svg className="animate-spin h-5 w-5 text-purple-400" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span className="text-gray-300">Claude is crafting your modern website...</span>
                </div>
              </div>
            )}
            {generatedHtml && (
              <SitePreview
                html={generatedHtml}
                dna={dna}
                originalUrl={originalUrl}
                isStreaming={step === 'generating'}
                onRegenerate={handleRegenerate}
                onReset={handleReset}
              />
            )}
          </>
        )}

        {/* Feature pills at bottom */}
        {step === 'idle' && (
          <div className="mt-16 flex flex-wrap justify-center gap-3">
            {[
              '🎨 Color extraction',
              '✍️ Typography detection',
              '🏷️ Brand personality',
              '⚡ Modern redesign',
              '📱 Responsive output',
              '💾 Download HTML',
            ].map((feature) => (
              <span
                key={feature}
                className="px-4 py-2 rounded-full bg-white/3 border border-white/8 text-gray-400 text-sm"
              >
                {feature}
              </span>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
