import React, { useState, useEffect } from 'react';
import { Scissors, FileText, Sparkles, HelpCircle, Layers, Archive, CheckCircle2 } from 'lucide-react';
import { getPdfPageCount } from '../../../services/pdfProcessor';

interface SplitPdfControlsProps {
  file: File;
  onSplit: (options: {
    mode?: 'custom' | 'fixed' | 'all';
    pageRanges?: string;
    chunkSize?: number;
  }) => void;
  isProcessing: boolean;
}

export const SplitPdfControls: React.FC<SplitPdfControlsProps> = ({
  file,
  onSplit,
  isProcessing,
}) => {
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const [splitMode, setSplitMode] = useState<'fixed' | 'custom' | 'all'>('fixed');
  
  // Mode: Fixed (e.g. 2-2 pages)
  const [chunkSize, setChunkSize] = useState<number>(2);

  // Mode: Custom ranges (e.g. 1-3, 5)
  const [pageRanges, setPageRanges] = useState('1');

  useEffect(() => {
    let isMounted = true;
    getPdfPageCount(file).then((count) => {
      if (isMounted) {
        setTotalPages(count);
        if (count > 1) {
          setPageRanges(`1-${Math.min(count, 3)}`);
        } else {
          setPageRanges('1');
        }
      }
    });
    return () => {
      isMounted = false;
    };
  }, [file]);

  const totalChunks = totalPages ? Math.ceil(totalPages / Math.max(1, chunkSize)) : 1;

  const handleSubmit = () => {
    if (splitMode === 'fixed') {
      onSplit({
        mode: 'fixed',
        chunkSize: Math.max(1, chunkSize),
      });
    } else if (splitMode === 'all') {
      onSplit({
        mode: 'all',
        chunkSize: 1,
      });
    } else {
      onSplit({
        mode: 'custom',
        pageRanges,
      });
    }
  };

  return (
    <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 text-sm font-semibold text-slate-900 dark:text-white">
        <div className="flex items-center gap-2">
          <Scissors className="w-4 h-4 text-brand-500" />
          <span>Split PDF / Page Extraction</span>
        </div>
        {totalPages !== null && (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
            {totalPages} Total {totalPages === 1 ? 'Page' : 'Pages'}
          </span>
        )}
      </div>

      {/* Mode Selection Tabs (iLovePDF Style) */}
      <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl text-xs font-semibold">
        <button
          type="button"
          onClick={() => setSplitMode('fixed')}
          className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg transition-all cursor-pointer ${
            splitMode === 'fixed'
              ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Fixed Ranges (e.g. 2 Pages)</span>
        </button>

        <button
          type="button"
          onClick={() => setSplitMode('custom')}
          className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg transition-all cursor-pointer ${
            splitMode === 'custom'
              ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Scissors className="w-3.5 h-3.5" />
          <span>Custom Extract</span>
        </button>

        <button
          type="button"
          onClick={() => setSplitMode('all')}
          className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg transition-all cursor-pointer ${
            splitMode === 'all'
              ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>All Pages Separated</span>
        </button>
      </div>

      {/* Mode 1: Split by Fixed Range (e.g. 2-2 Pages) */}
      {splitMode === 'fixed' && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Split into fixed page intervals of:
            </label>
            <div className="flex items-center gap-3">
              <div className="relative w-36">
                <input
                  type="number"
                  min="1"
                  max={totalPages || 100}
                  value={chunkSize}
                  onChange={(e) => setChunkSize(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-center"
                />
              </div>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Pages per file
              </span>
            </div>
          </div>

          {/* Quick preset buttons for chunk intervals */}
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="text-xs text-slate-500 self-center mr-1">Presets:</span>
            {[2, 3, 4, 5, 10].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setChunkSize(num)}
                className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  chunkSize === num
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                Every {num} Pages
              </button>
            ))}
          </div>

          {/* Dynamic Summary Callout */}
          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-xs text-blue-900 dark:text-blue-200 flex items-start gap-2.5">
            <Archive className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">
                Result: {totalChunks} separate PDF files packaged into 1 ZIP download
              </p>
              <p className="text-blue-700 dark:text-blue-300">
                Your {totalPages || 0}-page document will be split into chunks of {chunkSize} pages each (e.g. Part 1: Pages 1-{Math.min(chunkSize, totalPages || chunkSize)}, Part 2: Pages {chunkSize + 1}-{Math.min(chunkSize * 2, totalPages || chunkSize * 2)}, etc.).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Custom Extract (e.g. 1-3, 5, 8) */}
      {splitMode === 'custom' && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Pages to Extract
            </label>
            <div className="relative">
              <input
                type="text"
                value={pageRanges}
                onChange={(e) => setPageRanges(e.target.value)}
                placeholder="e.g. 1-3, 5, 8-10"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Enter page numbers or ranges separated by commas (e.g. 1-3, 5, 8).</span>
            </p>
          </div>

          {totalPages !== null && totalPages > 1 && (
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="text-xs text-slate-500 self-center mr-1">Quick Select:</span>
              <button
                type="button"
                onClick={() => setPageRanges('1')}
                className="py-1 px-2.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
              >
                Page 1 Only
              </button>
              <button
                type="button"
                onClick={() => setPageRanges(`1-${Math.min(totalPages, 3)}`)}
                className="py-1 px-2.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
              >
                First {Math.min(totalPages, 3)} Pages
              </button>
              <button
                type="button"
                onClick={() => setPageRanges(`1-${totalPages}`)}
                className="py-1 px-2.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
              >
                All Pages (1-{totalPages})
              </button>
            </div>
          )}

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
            Selected pages will be extracted and merged into a single clean PDF document.
          </div>
        </div>
      )}

      {/* Mode 3: All Pages Separated */}
      {splitMode === 'all' && (
        <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Extract Every Single Page</span>
          </div>
          <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed">
            Every page of your {totalPages || 0}-page document will be converted into its own individual PDF file (e.g. Page 1.pdf, Page 2.pdf, ..., Page {totalPages || 0}.pdf) and packaged into a convenient ZIP archive.
          </p>
        </div>
      )}

      {/* Main Action Button */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={isProcessing || (splitMode === 'custom' && !pageRanges.trim())}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-500/20 disabled:opacity-50 transition-all cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        <span>
          {splitMode === 'fixed'
            ? `Split into ${totalChunks} PDFs (.ZIP)`
            : splitMode === 'all'
            ? `Extract All ${totalPages || 0} Pages (.ZIP)`
            : 'Extract Selected Pages'}
        </span>
      </button>
    </div>
  );
};
