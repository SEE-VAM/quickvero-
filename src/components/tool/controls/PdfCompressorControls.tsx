import React, { useState, useEffect } from 'react';
import { Minimize2, Sparkles, Zap, Sliders } from 'lucide-react';

interface PdfCompressorControlsProps {
  onCompress: (options: {
    level: 'recommended' | 'extreme' | 'low' | 'custom';
    targetSizeKB?: number;
  }) => void;
  isProcessing: boolean;
  fileSize?: number;
  toolId?: string;
}

export const PdfCompressorControls: React.FC<PdfCompressorControlsProps> = ({
  onCompress,
  isProcessing,
  fileSize,
  toolId,
}) => {
  const origKB = fileSize ? Math.max(20, Math.round(fileSize / 1024)) : 1000;
  const minKB = Math.max(15, Math.round(origKB * 0.1));
  const maxKB = Math.max(minKB + 10, origKB > 25 ? origKB - 5 : origKB);

  const getInitialTargetKB = () => {
    if (toolId === 'compress-pdf-to-100kb') return Math.max(minKB, Math.min(100, maxKB));
    if (toolId === 'compress-pdf-to-200kb') return Math.max(minKB, Math.min(200, maxKB));
    if (toolId === 'compress-pdf-to-500kb') return Math.max(minKB, Math.min(500, maxKB));
    return Math.max(minKB, Math.min(maxKB, Math.round(origKB * 0.45)));
  };

  const isTargetTool =
    toolId === 'compress-pdf-to-100kb' ||
    toolId === 'compress-pdf-to-200kb' ||
    toolId === 'compress-pdf-to-500kb';

  const [level, setLevel] = useState<'recommended' | 'extreme' | 'low' | 'custom'>(
    isTargetTool ? 'custom' : 'recommended'
  );
  const [targetKB, setTargetKB] = useState<number>(getInitialTargetKB);

  useEffect(() => {
    setTargetKB(getInitialTargetKB());
    if (isTargetTool) setLevel('custom');
  }, [fileSize, toolId]);

  const presets = [
    {
      id: 'recommended',
      title: 'Recommended Compression',
      desc: 'Optimized balance. Reduces size by ~50% to 75% while keeping text and photos crisp.',
      badge: 'Popular (Balanced)',
      reduction: '~60% Smaller',
    },
    {
      id: 'extreme',
      title: 'Extreme Compression',
      desc: 'Maximum file size reduction. Reduces size by ~75% to 90%. Best for email and portal limits.',
      badge: 'Smallest File Size',
      reduction: '~80% Smaller',
    },
    {
      id: 'low',
      title: 'Low Compression',
      desc: 'Gentle compression. Reduces size by ~25% to 40% preserving maximum print fidelity.',
      badge: 'Highest Quality',
      reduction: '~35% Smaller',
    },
  ];

  const estimatedReduction = Math.max(1, Math.min(95, Math.round(((origKB - targetKB) / origKB) * 100)));

  const quickTargets = [100, 200, 500].filter((kb) => kb >= minKB && kb <= maxKB);

  return (
    <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-6">
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800 text-sm font-semibold text-slate-900 dark:text-white">
        <div className="flex items-center gap-2">
          <Minimize2 className="w-4 h-4 text-brand-500" />
          <span>Select PDF Compression Level</span>
        </div>
        {fileSize && (
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Original: {origKB >= 1024 ? `${(origKB / 1024).toFixed(2)} MB` : `${origKB} KB`}
          </span>
        )}
      </div>

      {/* Preset Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {presets.map((preset) => {
          const isSelected = level === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setLevel(preset.id as 'recommended' | 'extreme' | 'low')}
              className={`p-4 rounded-xl text-left border transition-all cursor-pointer relative ${
                isSelected
                  ? 'border-brand-600 bg-brand-50/70 dark:bg-brand-950/60 ring-2 ring-brand-500/20'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {preset.title}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed min-h-[34px]">
                {preset.desc}
              </p>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <span
                  className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                    isSelected
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {preset.badge}
                </span>
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  {preset.reduction}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Custom Target Size Slider */}
      <div
        onClick={() => setLevel('custom')}
        className={`p-4 sm:p-5 rounded-xl border transition-all cursor-pointer space-y-3 ${
          level === 'custom'
            ? 'border-brand-600 bg-brand-50/60 dark:bg-brand-950/50 ring-2 ring-brand-500/20'
            : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
              Custom Target Size Slider
            </span>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                level === 'custom'
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              Exact Size Control
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              ~{estimatedReduction}% Smaller
            </span>
            <div className="flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1">
              <input
                type="number"
                min={minKB}
                max={maxKB}
                value={targetKB}
                onChange={(e) => {
                  setLevel('custom');
                  const val = parseInt(e.target.value, 10);
                  if (!isNaN(val)) {
                    setTargetKB(Math.max(minKB, Math.min(maxKB, val)));
                  }
                }}
                className="w-14 text-xs font-bold text-slate-900 dark:text-white bg-transparent outline-none text-right"
              />
              <span className="text-[11px] font-semibold text-slate-500">KB</span>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <input
            type="range"
            min={minKB}
            max={maxKB}
            step={Math.max(1, Math.round((maxKB - minKB) / 100))}
            value={targetKB}
            onChange={(e) => {
              setLevel('custom');
              setTargetKB(Number(e.target.value));
            }}
            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-600"
          />
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium">
            <span>Smallest ({minKB} KB)</span>
            <span className="text-brand-600 dark:text-brand-400 font-bold">
              Target: {targetKB >= 1024 ? `${(targetKB / 1024).toFixed(2)} MB` : `${targetKB} KB`}
            </span>
            <span>Max Quality ({maxKB} KB)</span>
          </div>
        </div>

        {quickTargets.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mr-1">Quick set:</span>
            {quickTargets.map((kb) => (
              <button
                key={kb}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLevel('custom');
                  setTargetKB(kb);
                }}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                  level === 'custom' && targetKB === kb
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-brand-500'
                }`}
              >
                {kb} KB
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-xs">
        <Zap className="w-4 h-4 shrink-0 text-blue-500" />
        <span>100% In-Browser Compression: Optimizes image streams and document objects right on your device.</span>
      </div>

      <button
        onClick={() =>
          onCompress(
            level === 'custom'
              ? { level: 'custom', targetSizeKB: targetKB }
              : { level }
          )
        }
        disabled={isProcessing}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-sm bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-500/20 disabled:opacity-50 transition-all cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        <span>
          {level === 'custom'
            ? `Compress PDF to ~${targetKB >= 1024 ? `${(targetKB / 1024).toFixed(2)} MB` : `${targetKB} KB`}`
            : level === 'extreme'
            ? 'Compress PDF (Extreme - Maximum Reduction)'
            : level === 'low'
            ? 'Compress PDF (Low - Maximum Quality)'
            : 'Compress PDF (Recommended - Balanced)'}
        </span>
      </button>
    </div>
  );
};
