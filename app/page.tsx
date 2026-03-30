'use client';

import { useState } from 'react';

const TYPE_OPTIONS = [
  { value: 'button', label: 'Button / CTA' },
  { value: 'error', label: 'Error Message' },
  { value: 'success', label: 'Success Message' },
  { value: 'placeholder', label: 'Placeholder Text' },
  { value: 'tooltip', label: 'Tooltip / Hint' },
  { value: 'empty-state', label: 'Empty State' },
  { value: 'confirmation', label: 'Confirmation Dialog' },
  { value: 'notification', label: 'Notification / Alert' },
  { value: 'form-label', label: 'Form Label / Instruction' },
  { value: 'onboarding', label: 'Onboarding Step' },
];

const TONE_OPTIONS = [
  { value: 'friendly', label: 'Friendly & Warm' },
  { value: 'professional', label: 'Professional' },
  { value: 'playful', label: 'Playful & Fun' },
  { value: 'minimal', label: 'Minimal & Direct' },
  { value: 'empathetic', label: 'Empathetic & Supportive' },
  { value: 'confident', label: 'Confident & Bold' },
];

export default function UICopyPage() {
  const [context, setContext] = useState('');
  const [elementType, setElementType] = useState('button');
  const [tone, setTone] = useState('friendly');
  const [brandName, setBrandName] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!context.trim()) { setError('Please describe the UI context.'); return; }
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const res = await fetch('/api/ui-copy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context, elementType, tone, brandName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setOutput(data.output);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-amber-400 mb-2">UI/UX Microcopy Generator</h1>
          <p className="text-gray-400">Generate crisp, on-brand microcopy for buttons, errors, tooltips, and more.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-amber-300">Microcopy Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Element Type *</label>
              <div className="grid grid-cols-2 gap-2">
                {TYPE_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setElementType(opt.value)}
                    className={`text-sm px-3 py-2 rounded-lg border transition text-left ${
                      elementType === opt.value
                        ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                        : 'border-gray-600/50 bg-gray-800/40 text-gray-300 hover:border-gray-500'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Tone *</label>
              <div className="flex flex-wrap gap-2">
                {TONE_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setTone(opt.value)}
                    className={`text-sm px-3 py-1.5 rounded-full border transition ${
                      tone === opt.value
                        ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                        : 'border-gray-600/50 bg-gray-800/40 text-gray-400 hover:border-gray-500'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Brand / Product Name</label>
              <input
                type="text"
                value={brandName}
                onChange={e => setBrandName(e.target.value)}
                placeholder="e.g., Acme, Lumina, Notion"
                className="w-full bg-gray-800/70 border border-gray-600/50 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/70 transition"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">UI Context *</label>
              <textarea
                value={context}
                onChange={e => setContext(e.target.value)}
                placeholder="Describe what the user is doing, what they see, and what action they need to take. E.g., 'User tried to submit a form but missed a required field'"
                rows={4}
                className="w-full bg-gray-800/70 border border-gray-600/50 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/70 transition resize-none"
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3 bg-amber-600 hover:bg-amber-500 disabled:bg-amber-800 disabled:text-amber-300 rounded-xl font-semibold transition"
            >
              {loading ? 'Generating...' : 'Generate Microcopy'}
            </button>
          </div>

          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-amber-300 mb-4">Generated Copy</h2>
            {output ? (
              <div className="prose prose-invert prose-amber max-w-none text-gray-300">
                <div className="whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-500 text-sm">
                {loading ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-2 border-amber-500/30 border-t-amber-500 rounded-full animate-spin" />
                    <span>Generating microcopy...</span>
                  </div>
                ) : 'Your microcopy will appear here.'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
