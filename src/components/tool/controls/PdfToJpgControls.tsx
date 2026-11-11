import React, { useState, useEffect } from 'react';
import { FileImage, Images, Archive, Sparkles, CheckCircle2, Zap } from 'lucide-react';
import { getPdfPageCount } from '../../../services/pdfProcessor';

interface PdfToJpgControlsProps {
  file: File;
  onConvert: (options: { mode: 'all' | 'single'; pageNumber: number; dpi: number; quality: number }) => void;
  isProcessing: boolean;
}

export const PdfToJpgControls: React.FC<PdfToJpgControlsProps> = ({
  file,
  onConvert,
  isProcessing,
}) => {
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const [mode, setMode] = useState<'all' | 'single'>('all');
  const [pageNumber, setPageNumber] = useState(1);
  const [dpi, setDpi] = useState<number>(150);
  const [quality] = useState<number>(92);

  useEffect(() => {
    let isMounted = true;
    getPdfPageCount(file).then((count) => {
      if (isMounted) {
        setTotalPages(count);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [file]);

  return (
    <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 text-sm font-semibold text-slate-900 dark:text-white">
        <div className="flex items-center gap-2">
          <FileImage className="w-4 h-4 text-brand-500" />
          <span>PDF to JPG Converter</span>
        </div>
        {totalPages !== null && (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
            {totalPages} Total {totalPages === 1 ? 'Page' : 'Pages'}
          </span>
        )}
      </div>

      {/* Mode Selection Tabs (iLovePDF Style) */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
          Conversion Mode
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Option 1: Convert Entire PDF to ZIP */}
          <button
            type="button"
            onClick={() => setMode('all')}
            className={`p-4 rounded-xl border text-left transition-all relative ${
              mode === 'all'
                ? 'border-brand-600 bg-brand-50/70 dark:bg-brand-950/50 ring-2 ring-brand-500/20'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <Archive className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  All Pages to JPG (.ZIP)
                </span>
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-brand-600 text-white">
                Popular
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Convert every page into high-resolution JPG images and download them all in a single ZIP file.
            </p>
          </button>

          {/* Option 2: Convert Single Page */}
          <button
            type="button"
            onClick={() => setMode('single')}
            className={`p-4 rounded-xl border text-left transition-all ${
              mode === 'single'
                ? 'border-brand-600 bg-brand-50/70 dark:bg-brand-950/50 ring-2 ring-brand-500/20'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <FileImage className="w-4 h-4 text-brand-600 dark:text-brand-400" />
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                Single Page to JPG
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Select one specific page from your PDF and export it as an individual image file.
            </p>
          </button>
        </div>
      </div>

      {/* Dynamic Sub-Controls Based on Mode */}
      {mode === 'all' ? (
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>
              All {totalPages || '...'} pages will be rendered as crisp JPGs and bundled into a ZIP.
            </span>
          </div>
          <span className="font-semibold text-brand-600 dark:text-brand-400 shrink-0">
            1 ZIP Archive
          </span>
        </div>
      ) : (
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Select Page Number
          </label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min={1}
              max={totalPages || 999}
              value={pageNumber}
              onChange={(e) => setPageNumber(Math.max(1, Math.min(totalPages || 999, parseInt(e.target.value) || 1)))}
              className="w-28 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => setPageNumber(1)}
                className="px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
              >
                Page 1
              </button>
              {totalPages && totalPages > 1 && (
                <button
                  type="button"
                  onClick={() => setPageNumber(totalPages)}
                  className="px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
                >
                  Last Page ({totalPages})
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Resolution / DPI Controls */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Image Resolution & Quality
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setDpi(150)}
            className={`p-3 rounded-xl border text-left transition-all ${
              dpi === 150
                ? 'border-brand-600 bg-brand-50/70 dark:bg-brand-950/60 ring-2 ring-brand-500/20'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-1.5 mb-0.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-xs font-bold text-slate-900 dark:text-white">150 DPI (Fast)</span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              Optimal for sharing, web preview, and small file size.
            </p>
          </button>

          <button
            type="button"
            onClick={() => setDpi(300)}
            className={`p-3 rounded-xl border text-left transition-all ${
              dpi === 300
                ? 'border-brand-600 bg-brand-50/70 dark:bg-brand-950/60 ring-2 ring-brand-500/20'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-1.5 mb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-500" />
              <span className="text-xs font-bold text-slate-900 dark:text-white">300 DPI (Ultra Sharp)</span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              High definition print resolution with maximum clarity.
            </p>
          </button>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={() => onConvert({ mode, pageNumber, dpi, quality })}
        disabled={isProcessing}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-sm bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-500/20 disabled:opacity-50 transition-all cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        <span>
          {mode === 'all'
            ? `Convert All ${totalPages ? `${totalPages} Pages` : 'Pages'} to JPG (.ZIP)`
            : `Convert Page ${pageNumber} to JPG`}
        </span>
      </button>
    </div>
  );
};
