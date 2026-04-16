'use client';

import { useState, FormEvent } from 'react';

interface URLInputProps {
  onSubmit: (url: string) => void;
  loading: boolean;
}

export default function URLInput({ onSubmit, loading }: URLInputProps) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    const trimmed = value.trim();
    if (!trimmed) {
      setError('Please enter a website URL');
      return;
    }
    // Basic URL validation
    try {
      const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : 'https://' + trimmed;
      new URL(withProtocol);
    } catch {
      setError('Please enter a valid URL (e.g. https://company.com)');
      return;
    }
    onSubmit(trimmed);
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
          </div>
          <input
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError('');
            }}
            placeholder="https://company.com"
            disabled={loading}
            className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 text-lg focus:outline-none focus:border-purple-500/60 focus:bg-white/8 transition-all duration-200 disabled:opacity-50"
          />
        </div>

        {error && (
          <p className="text-red-400 text-sm pl-2">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading || !value.trim()}
          className="w-full py-4 rounded-2xl font-semibold text-lg transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer
            bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500
            text-white shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40
            active:scale-[0.98]"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Extracting Brand DNA...
            </span>
          ) : (
            'Extract Brand DNA →'
          )}
        </button>

        <p className="text-center text-gray-500 text-sm">
          Try: stripe.com · airbnb.com · notion.so · your-client.com
        </p>
      </form>
    </div>
  );
}
